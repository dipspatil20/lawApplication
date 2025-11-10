from flask import Flask, render_template
import json

app = Flask(__name__)

# Load laws from the JSON file
def load_laws():
    with open("data/laws.json", "r", encoding="utf-8") as f:
        return json.load(f)
    
@app.route("/")
def home():
    laws = load_laws()
    print(f"Total laws loaded: {len(laws)}")  # ✅ Debug print
    categories = sorted(set(law["category"] for law in laws))
    return render_template("index.html", laws=laws, categories=categories)



@app.route("/law/<int:law_id>")
def law_detail(law_id):
    laws = load_laws()
    if 0 <= law_id < len(laws):
        return render_template("law_detail.html", law=laws[law_id])
    return "Law not found", 404

if __name__ == "__main__":
    app.run(debug=True)
