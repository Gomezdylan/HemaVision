from getpass import getpass

from backend.app.authentication.passwords import hash_password
from backend.app.database.user_queries import create_user, get_user_by_email
from backend.app.database.connection import initialize_database

#Create admin script. Intended to create the first user in the database for deployment
def main():
    initialize_database()

    email = input("Enter Admin email: ").strip()
    password = getpass("Admin password: ")
    confirmPassword = getpass("Confirm Password: ")

    if "@" not in email:
        print("Invalid Email. Please include @")
        return

    if password != confirmPassword:
        print("Passwords do not match.")
        return

    if get_user_by_email(email):
        print("An account with this email already exists")
        return
    create_user(email = email, password_hash= hash_password(password), role = "admin")
    print("Admin account created successfully.")

if __name__ == "__main__":
    main()