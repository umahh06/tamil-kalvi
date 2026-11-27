from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from pydantic import BaseModel
from app.services.speech_service import SpeechService

router = APIRouter(prefix="/speech", tags=["Speech"])

class SpeechRecognizeJsonRequest(BaseModel):
    audio_base64: str
    expected_letter: Optional[str] = None

@router.post("/recognize")
async def recognize_audio(
    file: Optional[UploadFile] = File(None),
    audio_base64: Optional[str] = Form(None),
    expected_letter: Optional[str] = Form(None)
):
    try:
        result = await SpeechService.process_audio(
            file=file,
            audio_base64=audio_base64,
            expected_letter=expected_letter
        )
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Speech recognition error: {str(e)}")

@router.post("/recognize-json")
async def recognize_audio_json(payload: SpeechRecognizeJsonRequest):
    try:
        result = await SpeechService.process_audio(
            audio_base64=payload.audio_base64,
            expected_letter=payload.expected_letter
        )
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Speech recognition error: {str(e)}")
