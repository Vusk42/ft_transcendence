# **************************************************************************** #
#                                                                              #
#                                                         :::      ::::::::    #
#    views.py                                           :+:      :+:    :+:    #
#                                                     +:+ +:+         +:+      #
#    By: marudlof <marudlof@student.42angouleme.fr  +#+  +:+       +#+         #
#                                                 +#+#+#+#+#+   +#+            #
#    Created: 2026/12/08 17:25:28 by marudlof          #+#    #+#              #
#    Updated: 2026/12/08 17:25:45 by marudlof         ###   ########.fr        #
#                                                                              #
# **************************************************************************** #

from django.db import connection
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    connection.ensure_connection()
    return Response({"status": "ok"})
