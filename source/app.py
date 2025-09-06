from flask import Flask, request, redirect, url_for, render_template, g, flash
from database import Database

# --- Initialisation de Flask ---
app = Flask(__name__, static_url_path="", static_folder="static")
app.secret_key = "supersecretkey"  # nécessaire pour flash


# --- Gestion de la base de données ---
def get_db():
    if not hasattr(g, "_database"):
        g._database = Database()
    return g._database

@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, "_database", None)
    if db:
        db.disconnect()


# --- Routes ---

# Page d'accueil
@app.route("/")
def index():
    db = get_db()
    espece = request.args.get("espece")
    if espece:
        animals = db.rechercher_animaux_par_espece(espece)
    else:
        animals = db.get_animaux()
    return render_template("index.html", animals=animals)


# Page de recherche
@app.route("/search")
def search():
    db = get_db()
    espece = request.args.get("espece")
    if not espece:
        return render_template("search.html", query="", animals=[])
    animals = db.rechercher_animaux_par_espece(espece)
    return render_template("search.html", query=espece, animals=animals)


# Détails d'un animal
@app.route("/animal/<int:animal_id>")
def details(animal_id):
    db = get_db()
    animal = db.get_animal(animal_id)
    if not animal:
        return render_template("404.html"), 404
    return render_template("details.html", animal=animal)


# Ajouter un animal
@app.route("/ajouter", methods=["GET", "POST"])
def ajouter():
    if request.method == "POST":
        db = get_db()
        try:
            age = int(request.form.get("age", 0))
        except ValueError:
            flash("L'âge doit être un nombre entier.")
            return render_template("form.html", data=request.form)

        data = {
            "nom": request.form.get("nom", "").strip(),
            "espece": request.form.get("espece", "").strip(),
            "race": request.form.get("race", "").strip(),
            "age": age,
            "description": request.form.get("description", "").strip(),
            "courriel": request.form.get("courriel", "").strip(),
            "adresse": request.form.get("adresse", "").strip(),
            "ville": request.form.get("ville", "").strip(),
            "cp": request.form.get("cp", "").strip()
        }

        # Vérification des champs obligatoires
        if not data["nom"] or not data["espece"]:
            flash("Le nom et l'espèce sont obligatoires.")
            return render_template("form.html", data=request.form)

        db.add_animal(**data)
        flash("Animal ajouté avec succès !")
        return redirect(url_for("index"))

    return render_template("form.html")


# --- Lancement du serveur ---
if __name__ == "__main__":
    app.run(debug=True)
