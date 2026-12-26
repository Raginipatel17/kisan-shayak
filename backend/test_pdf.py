
from document_processing.pdf_to_images import convert_pdf_to_images

pdf_path = "uploads/1798266044583-Scanned_Document_23__2_.pdf"

images = convert_pdf_to_images(
    pdf_path,
    "processed/page_images"
)

print("PDF converted successfully!")

for image in images:
    print(image)
