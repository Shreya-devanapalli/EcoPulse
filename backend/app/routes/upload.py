from fastapi import APIRouter, UploadFile, File
import pandas as pd

router = APIRouter()


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)

    total_electricity = int(df["Electricity"].sum())
    total_water = int(df["Water"].sum())
    total_waste = int(df["Waste"].sum())
    buildings = int(df["Building"].nunique())

    # Simple sustainability score
    score = 100

    if total_electricity > 3000:
        score -= 10

    if total_water > 150000:
        score -= 10

    if total_waste > 350:
        score -= 10

    summary = {
        "total_electricity": total_electricity,
        "total_water": total_water,
        "total_waste": total_waste,
        "buildings": buildings,
        "sustainability_score": score,
    }

    chart_data = df.to_dict(orient="records")

    return {
        "filename": file.filename,
        "rows": len(df),
        "columns": list(df.columns),
        "summary": summary,
        "chart_data": chart_data,
    }