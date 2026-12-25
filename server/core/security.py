from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()

def hash_password(entered_password):
    return password_hash.hash(entered_password)

def verify_password(plain_password, hashed_password):
    return password_hash.verify(
        password=plain_password,
        hash=hashed_password
    )
