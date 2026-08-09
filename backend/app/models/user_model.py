from app.database.connection import get_connection


class UserModel:

    @staticmethod
    def create_user(full_name, email, password):

        connection = get_connection()

        cursor = connection.cursor()

        query = """
        INSERT INTO users
        (full_name,email,password)
        VALUES(%s,%s,%s)
        """

        cursor.execute(query, (full_name, email, password))

        connection.commit()

        cursor.close()
        connection.close()

    @staticmethod
    def get_user_by_email(email):

        connection = get_connection()

        cursor = connection.cursor(dictionary=True)

        query = "SELECT * FROM users WHERE email=%s"

        cursor.execute(query, (email,))

        user = cursor.fetchone()

        cursor.close()
        connection.close()

        return user