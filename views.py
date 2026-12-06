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
	# easy_difficulty = {
	# 	[{
	# 		"question": "What is a primary function of a digital counter in addition to counting event occurrences via clock pulses?",
	# 		"choices": [
	# 			"Storing permanent non-volatile code.",
	# 			"Acting as a frequency divider.",
	# 			"Converting analog signals to digital.",
	# 			"Amplifying weak sensor voltages."
    #     	],
    #         "answer": 1	
	# 	},

	# 	{
	# 		"question": "How are flip-flops clocked in a synchronous counter compared to an asynchronous counter?",
	# 		"options": [
	# 			"Triggered only when an external reset goes low.",
	# 			"Driven by the previous flip-flop's output.",
	# 			"Driven by a common clock simultaneously.",
	# 			"Clocked by alternating opposite clock edges."
    #     	],
	# 		"answer": 2
	# 	},

	# 	{
	# 		"question": "Why does an asynchronous counter suffer from cumulative propagation delay as more flip-flops are added",
	# 		"options": [
	# 			"All flip-flops share a heavy resistive load.",
	# 			"Logic gates invert the clock twice per cycle.",
	# 			"Each state clocks the next in series.",
	# 			"Clock pulses skip every second rising edge."
	# 		],
	# 		"answer": 2,
	# 	},

	# 	{
	# 		"question": "Which characteristic applies to an asynchronous counter rather than a synchronous counter?",
	# 		"options": [
	# 			"Higher maximum operating frequency.",
	# 			"Absence of decoding errors.",
	# 			"Simpler design and implementation.",
	# 			"Arbitrary custom count sequences."
	# 		],
	# 		"answer": 2,
	# 	}
	# 	]
	# }
	return render_template('quiz.html')