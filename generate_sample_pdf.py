import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate():
    pdf_path = "sample_soil_report.pdf"
    doc = SimpleDocTemplate(pdf_path, pagesize=letter)
    story = []
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'Title',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#1b5e20'),
        spaceAfter=15
    )
    
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=16,
        spaceAfter=10
    )
    
    story.append(Paragraph("AgriLab Soil Test Certificate", title_style))
    story.append(Spacer(1, 10))
    story.append(Paragraph("This document certifies the chemical composition analysis of the submitted soil sample.", body_style))
    story.append(Spacer(1, 15))
    story.append(Paragraph("<b>Soil Nutrition Analysis Metrics:</b>", body_style))
    story.append(Paragraph("• Nitrogen (N) concentration: <b>85 mg/kg</b>", body_style))
    story.append(Paragraph("• Phosphorus (P) concentration: <b>48 mg/kg</b>", body_style))
    story.append(Paragraph("• Potassium (K) concentration: <b>95 mg/kg</b>", body_style))
    story.append(Paragraph("• Soil pH Level: <b>6.20</b>", body_style))
    story.append(Spacer(1, 20))
    story.append(Paragraph("Note: This certificate can be uploaded to the AgriPredict AI platform to automate values input fields extraction.", body_style))
    
    doc.build(story)
    print(f"Generated sample soil report PDF at {pdf_path}")

if __name__ == "__main__":
    generate()
