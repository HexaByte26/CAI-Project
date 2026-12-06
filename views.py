from flask import Blueprint, render_template, abort, redirect, url_for, session

views = Blueprint('views', __name__)

@views.route('/')
def index():
  return render_template('front_page.html')

@views.route('/landing-page')
def front_page():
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