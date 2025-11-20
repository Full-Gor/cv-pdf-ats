#!/usr/bin/env python3
"""
Script de génération de CV ATS en PDF
"""
import os
from weasyprint import HTML

def generate_pdf():
    """Génère le PDF à partir du fichier HTML"""
    print("🚀 Démarrage de la génération du PDF...")

    # Chemins
    current_dir = os.path.dirname(os.path.abspath(__file__))
    html_file = os.path.join(current_dir, 'cv-ats.html')
    pdf_file = os.path.join(current_dir, 'CV-Arnaud-Barotteaux-ATS.pdf')

    # Vérifier que le fichier HTML existe
    if not os.path.exists(html_file):
        print(f"❌ Erreur: Le fichier {html_file} n'existe pas")
        return False

    try:
        # Générer le PDF
        HTML(filename=html_file).write_pdf(pdf_file)
        print(f"✅ PDF généré avec succès: {pdf_file}")
        print(f"📄 Taille du fichier: {os.path.getsize(pdf_file) / 1024:.2f} KB")
        return True
    except Exception as e:
        print(f"❌ Erreur lors de la génération du PDF: {e}")
        return False

if __name__ == "__main__":
    generate_pdf()
