from __future__ import annotations

import json

from app.core.config import settings
from app.core.exceptions import ExternalServiceError


class GroqProvider:

    def __init__(self):
        if not settings.groq_api_key:
            raise ExternalServiceError(
                "Groq API key is not configured"
            )

        try:
            from groq import AsyncGroq
        except ImportError as exc:
            raise ExternalServiceError(
                "Install groq to use Groq"
            ) from exc

        self.client = AsyncGroq(
            api_key=settings.groq_api_key
        )

    async def generate_text(self, prompt: str) -> str:
        try:
            response = await self.client.chat.completions.create(
                model=settings.groq_model,
                messages=[
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
            )

            return response.choices[0].message.content or ""

        except Exception as exc:
            raise ExternalServiceError(
                "Groq request failed"
            ) from exc

    async def generate_json(self, prompt: str) -> dict:
        try:
            response = await self.client.chat.completions.create(
                model=settings.groq_model,
                messages=[
                    {
                        "role": "system",
                        "content": "Return only a valid JSON object."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.3,
                response_format={"type": "json_object"}
            )

            content = response.choices[0].message.content or ""
            result = json.loads(content)

            if not isinstance(result, dict):
                raise ValueError("Expected a JSON object")

            return result

        except Exception as exc:
            raise ExternalServiceError(
                "Groq JSON generation failed"
            ) from exc