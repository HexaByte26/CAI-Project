from flask import Blueprint, render_template, request, flash, redirect, url_for, session
from db import DBMS

dbms = DBMS()
auth = Blueprint('auth', __name__)

@auth.route('/login', methods=['GET', 'POST'])
def login():
	if request.method == 'GET':
		return render_template('login.html')
	
	tupc_id = request.form.get('tupc_id', '').strip()
	password = request.form.get('password', '')

	dbms.connect()
	profile = dbms.fetch_profile(tupc_id, password)
	if profile:
		# Adjust tuple/dict keys if fetch_profile returns a dict instead of a tuple
		session['user'] = {
			'tupc_id': profile[0] if isinstance(profile, (tuple, list)) else profile.get('tupc_id', tupc_id),
			'gsfe_email': profile[1] if isinstance(profile, (tuple, list)) else profile.get('gsfe_email', ''),
			'fname': profile[2] if isinstance(profile, (tuple, list)) else profile.get('fname', ''),
			'lname': profile[3] if isinstance(profile, (tuple, list)) else profile.get('lname', '')
		}
		return redirect(url_for('views.dashboard'))

	flash("Invalid TUPC ID or password")
	return render_template('login.html')


@auth.route('/sign-up', methods=['GET', 'POST'])
def sign_up():
	if request.method == 'GET':
		return render_template('sign-up.html')
	
	tupc_id = request.form.get('tupc_id', '').strip()
	gsfe_email = request.form.get('gsfe_email', '').strip()
	fname = request.form.get('fname', '').strip()
	lname = request.form.get('lname', '').strip()
	password = request.form.get('password', '')
	confirm_password = request.form.get('confirm_password', '')

	if tupc_id.count("-") != 2:
		flash("Invalid TUPC ID format (expected TUPC-XX-XXXX)")
		return render_template('sign-up.html')

	school_code, year, identification = tupc_id.split("-")

	if '@' not in gsfe_email:
		flash("Invalid email")
		return render_template('sign-up.html')

	at_symbol_index = gsfe_email.index('@')
	email_format = gsfe_email[at_symbol_index:]

	if email_format != "@gsfe.tupcavite.edu.ph":
		flash("Invalid email domain (must be @gsfe.tupcavite.edu.ph)")
		return render_template('sign-up.html')

	if school_code.upper() != "TUPC":
		flash("Invalid TUP school code")
		return render_template('sign-up.html')

	if not year.isdigit():
		flash("Invalid year")
		return render_template('sign-up.html')

	if len(identification) < 4:
		flash("Invalid identification code")
		return render_template('sign-up.html')

	if len(fname) < 2 or len(lname) < 2:
		flash("First Name and Last Name length must be 2 or greater")
		return render_template('sign-up.html')

	if password != confirm_password:
		flash("Password and confirm password do not match")
		return render_template('sign-up.html')

	if len(password) < 8:
		flash("Password length must be 8 or greater")
		return render_template('sign-up.html')

	dbms.connect()
	dbms.save_profile((tupc_id.upper(), gsfe_email, fname, lname, password))

	return redirect(url_for('auth.login'))