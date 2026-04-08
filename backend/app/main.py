from flask import Flask, session, redirect, url_for, request, render_template
from flask_cors import CORS
from routes.predict import predict_bp
from routes.logs import logs_bp
from routes.sensor import sensor_bp
from database.db import init_db

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'  # Change this to a secure key
CORS(app)

init_db()

app.register_blueprint(predict_bp)
app.register_blueprint(logs_bp)
app.register_blueprint(sensor_bp)

@app.route('/')
def home():
    if 'username' in session:
        return redirect(url_for('dashboard'))
    return redirect(url_for('login'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        if username == 'farmer' and password == 'password':  # Simple hardcoded auth
            session['username'] = username
            return redirect(url_for('dashboard'))
        else:
            return render_template('login.html', error='Invalid credentials')
    return render_template('login.html')

@app.route('/dashboard')
def dashboard():
    if 'username' not in session:
        return redirect(url_for('login'))
    return render_template('dashboard.html')

@app.route('/logout')
def logout():
    session.pop('username', None)
    return redirect(url_for('login'))

if __name__ == "__main__":
    app.run(debug=True)