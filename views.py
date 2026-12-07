from flask import Blueprint, render_template, abort, redirect, url_for, session, request, jsonify
from db import DBMS

dbms = DBMS()
views = Blueprint('views', __name__)

@views.route('/home')
def front_page():
	return render_template('front_page.html')

@views.route('/')
def index():
	return render_template('landing_page.html')

@views.route('/topic')
def sequential_circuit():
	return render_template('topic.html')

@views.route('/sub-topic-<int:number>')
def sub_topic(number):
	if number not in (1, 2):
		abort(404)
	return render_template(f'sub_topic_{number}.html')

@views.route('/dashboard')
def dashboard():
	user_data = session.get('user')
	return render_template('dashboard.html', user=user_data)

@views.route('/logout')
def logout():
	session.pop('user', None)
	return redirect(url_for('views.front_page'))

@views.route('/user-<tup_id>')
def user(tup_id):
	user_data = session.get('user') or {'tupc_id': tup_id}
	return render_template('dashboard.html', user=user_data)

@views.route('/quiz')
def quiz():
	return render_template('quiz.html')

@views.route('/quiz/complete', methods=['POST'])
def complete_quiz():
    data = request.get_json(silent=True) or {}
    difficulty = str(data.get('difficulty', 'all')).lower()
    if difficulty not in ('all', 'easy', 'medium', 'hard'):
        return jsonify({'status': 'error', 'message': 'Invalid difficulty'}), 400

    try:
        score = int(data.get('score', 0))
        total = int(data.get('total', 0))
    except (TypeError, ValueError):
        return jsonify({'status': 'error', 'message': 'Invalid score or total'}), 400

    if total <= 0 or score < 0 or score > total:
        return jsonify({'status': 'error', 'message': 'Score out of range'}), 400

    user = session.get('user') or {}
    tupc_id = user.get('tupc_id') or 'GUEST'

    dbms.save_quiz_result(tupc_id, difficulty, score, total)
    return jsonify({'status': 'saved', 'tupc_id': tupc_id, 'difficulty': difficulty, 'score': score, 'total': total})

@views.route('/about-us')
def about_us():
	return render_template('about_us.html')