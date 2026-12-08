import pytest
from django.contrib.auth import get_user_model
from django.db import IntegrityError

User = get_user_model()

@pytest.mark.django_db
def test_create_user():
    user = User.objects.create_user(username="mrudloff", email="mrudloff@example.com", password="42Angouleme-pass")

    assert user.email == "mrudloff@example.com"
    assert user.check_password("42Angouleme-pass")

@pytest.mark.django_db
def test_email_is_unique():
    User.objects.create_user(username="mrudloff", email="same@example.com", password="42Angouleme-pass")

    with pytest.raises(IntegrityError):
        User.objects.create_user(username="llin", email="same@example.com", password="42Angouleme-pass")
