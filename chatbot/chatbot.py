import json
import torch
from sentence_transformers import SentenceTransformer, util

# On charge le modèle (Open source)
model = SentenceTransformer('all-MiniLM-L6-v2')

bd_data = []
try:
    with open('bd.json', 'r', encoding='utf-8') as f:
        bd_data = json.load(f)
except:
    bd_data = []

# Pré-calcul des embeddings
questions_bd = [item['question'] for item in bd_data]
bd_embeddings = model.encode(questions_bd, convert_to_tensor=True)

#       <-- comparaison de question en entré et question db --> 
def obtenir_reponse(texte_utilisateur):
    """
    Prend une phrase, trouve la plus proche par cosinus et retourne la réponse.
    """
    if not bd_data:
        return "Erreur: BD vide"

    # Encodage de la phrase utilisateur
    user_embedding = model.encode(texte_utilisateur, convert_to_tensor=True)

    # Calcul du Cosinus (Comparaison)
    scores = util.cos_sim(user_embedding, bd_embeddings)

    # Récupération de l'index du meilleur score
    meilleur_index = torch.argmax(scores).item()
    
    # Retourne uniquement le texte de la réponse
    return bd_data[meilleur_index]['reponse']


if __name__ == "__main__":
    
    # print(obtenir_reponse("Peut-on participer depuis chez nous ou pas ?"))
    print(obtenir_reponse("شنهي فايدة ذي المسابقة؟"))