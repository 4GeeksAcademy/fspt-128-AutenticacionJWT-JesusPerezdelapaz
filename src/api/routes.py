"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from sqlalchemy import select
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


@api.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('user_name')
    email = data.get('email')
    password = data.get('password')
    img = data.get('img')
    

    print(data)
    if not email or not password or not username:
        return jsonify({"error": "the username, email & password are required"}), 400

    existing_email = db.session.execute(
        select(User).where(User.email == email)).scalar_one_or_none()
    existing_username = db.session.execute(select(User).where(
        User.user_name == username)).scalar_one_or_none()
    if existing_email:
        return jsonify({"Error": "This email is already registered"}), 400
    if existing_username:
        return jsonify({"Error": "This username already exists"}), 400
    new_user = User(user_name = username,
                    email = email,
                    img = img )
    
    new_user.set_password(password)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"Info": "User created succesfully"}), 200


@api.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    response = [user.serialize() for user in users]
    return jsonify(response), 200


@api.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return jsonify({"error": "the email and password are required"}), 400
    user = db.session.execute(select(User).where(
        User.email == email)).scalar_one_or_none()
    if user is None:
        return jsonify({"Error": "Incorrect email or password"}), 400

    if user.check_password(password):
        acces_token = create_access_token(identity=str(user.id))
        return jsonify({
            "Info": "login succesful",
            "token": acces_token
        }), 200
    else:
        return jsonify({"Error": "Incorrect email or password"}), 400


@api.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))
    if not user:
        return ({"error": "user not found"}), 404
    return jsonify(user.serialize()), 200
