
from uuid import UUID

import jwt

from django.conf import settings

from jwt import PyJWKClient

from jwt.exceptions import (
    ExpiredSignatureError,
    InvalidTokenError,
    PyJWKClientError,
    PyJWKClientConnectionError,
)

from rest_framework.exceptions import (
    AuthenticationFailed,
    APIException,
    PermissionDenied,
)


# ==========================================
# CLAVES PÚBLICAS DE MICROSOFT
# ==========================================

jwks_client = PyJWKClient(
    settings.AZURE_JWKS_URL,
    cache_jwk_set=True,
    lifespan=300,
    timeout=10,
)


class ServicioIdentidadNoDisponible(APIException):
    status_code = 503

    default_detail = (
        "El servicio de validación de identidad "
        "no está disponible temporalmente."
    )

    default_code = "identity_service_unavailable"


# ==========================================
# VALIDAR TOKEN DE MICROSOFT
# ==========================================

def validar_token_azure(token: str) -> dict:

    try:

        header = jwt.get_unverified_header(token)

        if header.get("alg") != "RS256":
            raise AuthenticationFailed(
                "Algoritmo de firma no permitido."
            )

        if not isinstance(header.get("kid"), str):
            raise AuthenticationFailed(
                "Identificador de firma inválido."
            )

        # Obtener la clave pública correspondiente.

        signing_key = (
            jwks_client.get_signing_key_from_jwt(token)
        )

        # Validar firma, audiencia, emisor y vigencia.

        claims = jwt.decode(
            token,
            signing_key.key,

            algorithms=["RS256"],

            audience=settings.AZURE_API_AUDIENCE,

            issuer=settings.AZURE_ISSUER,

            leeway=30,

            options={
                "verify_signature": True,
                "verify_exp": True,
                "verify_nbf": True,
                "verify_iat": True,
                "verify_aud": True,
                "verify_iss": True,
                "strict_aud": True,

                "require": [
                    "exp",
                    "iat",
                    "nbf",
                    "iss",
                    "aud",
                    "tid",
                    "oid",
                    "azp",
                    "scp",
                    "ver",
                    "sub",
                ],
            },
        )

    except ExpiredSignatureError as exc:
        raise AuthenticationFailed(
            "El token de acceso ha expirado."
        ) from exc

    except PyJWKClientConnectionError as exc:
        raise ServicioIdentidadNoDisponible() from exc

    except PyJWKClientError as exc:
        raise AuthenticationFailed(
            "No fue posible verificar la firma del token."
        ) from exc

    except InvalidTokenError as exc:
        raise AuthenticationFailed(
            "El token de acceso no es válido."
        ) from exc

    # ==========================================
    # VALIDAR VERSIÓN
    # ==========================================

    if claims.get("ver") != "2.0":
        raise AuthenticationFailed(
            "Versión de token no permitida."
        )

    # ==========================================
    # VALIDAR TENANT
    # ==========================================

    if claims.get("tid") != settings.AZURE_TENANT_ID:
        raise AuthenticationFailed(
            "El directorio de Microsoft no está autorizado."
        )

    # ==========================================
    # VALIDAR APLICACIÓN CLIENTE
    # ==========================================

    if claims.get("azp") != settings.AZURE_CLIENT_ID:
        raise AuthenticationFailed(
            "La aplicación cliente no está autorizada."
        )

    # ==========================================
    # VALIDAR ÁMBITO DE ACCESO
    # ==========================================

    scope = claims.get("scp")

    if not isinstance(scope, str):
        raise AuthenticationFailed(
            "El token no contiene permisos delegados."
        )

    if settings.AZURE_REQUIRED_SCOPE not in scope.split():
        raise PermissionDenied(
            "El token no tiene permiso para acceder a la API."
        )

    # ==========================================
    # VALIDAR IDENTIDAD DEL USUARIO
    # ==========================================

    try:
        UUID(claims["tid"])
        UUID(claims["oid"])

    except (ValueError, TypeError, AttributeError) as exc:
        raise AuthenticationFailed(
            "La identidad de Microsoft no es válida."
        ) from exc

    return claims
