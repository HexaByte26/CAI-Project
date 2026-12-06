from flask import Blueprint, render_template, abort, redirect, url_for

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
  return render_template('dashboard.html')

@views.route('/logout')
def logout():
  # placeholder until real login sessions exist
  return redirect(url_for('views.front_page'))

@views.route('/user-<tup_id>')
def user(tup_id):
  return render_template('dashboard.html')