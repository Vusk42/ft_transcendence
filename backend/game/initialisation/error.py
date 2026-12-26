class InvalidMoveFormat(Exception):
    code = "INVALID_FORMAT"

class NotAvaible(Exception):
    code = "CELL_OCCUPIED"

class OutOfBound(Exception):
    code = "OUT_OF_BOUND"

class NotPlayerTurn(Exception):
    code = "NOT_PLAYER_TURN"

class GameOver(Exception):
    code = "GAME_OVER"