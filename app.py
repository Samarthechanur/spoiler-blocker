from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/check_spoiler', methods=['POST'])
def check_spoiler():
    data = request.json
    text = data.get('text', '')
    
    # Dummy logic to detect spoiler keywords
    spoiler_keywords = ["spoiler", "ending", "death", "dies", "finale"]
    found_spoilers = [word for word in spoiler_keywords if word.lower() in text.lower()]
    
    is_spoiler = len(found_spoilers) > 0
    
    return jsonify({'is_spoiler': is_spoiler, 'spoiler_words': found_spoilers})

if __name__ == "__main__":
    app.run(debug=True)
