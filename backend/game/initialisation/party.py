from error import NotAvaible, OutOfBound, NotPlayerTurn, GameOver, InvalidMoveFormat
from player import Player

# Macro for state of the party
OFF = False
ON = True

class Party:
    def __init__(self, players: list[Player]):
        # Initialisation map
        self.high: int = self.initialisation_high(self.number_of_player)
        self.length: int = self.initialisation_length(self.number_of_player)
        self.map: list[list[str]] = self.initialisation_map()

        # player information
        self.players: list[Player] = players
        self.number_of_player: int = len(players)
        self.current_player = 0

        # win settings
        self.winner: Player | None = None
        self.is_draw = False
        self.winning_cells: list[tuple[int, int]] | None = None

        # Party state
        self.available_cells: list[tuple[int, int]] = self.initialisation_cells()
        self.state: bool = ON


# ---- INITIALISATIONS ----

    def initialisation_high(self, number_of_player: int) -> int:
        if (number_of_player == 2):
            return 3
        return 4

    def initialisation_length(self, number_of_player: int) -> int:
        if (number_of_player == 2):
            return 3
        return 4

    def initialisation_map(self) -> list[list[str]]:
        i : int = 0
        tab = []
        for i in range (self.high):
            tmp: list[str] = []
            for j in range (self.length):
                tmp.append("0")
            tab.append(tmp)
        return tab

    def initialisation_cells(self) -> list[tuple[int, int]]:
        return [(row, col)
            for row in range(self.high)
            for col in range(self.length)
            if self.map[row][col] == "0"]

# ---- CHECK VICTORY AND DRAW ----

    #check if someone win in diagonal
    def diagonal(self, player: str, i: int, j: int) -> bool:
        
        # the map must have 2 lines below i
        if (i + 2 >= self.high):
            return False

        # right diagonal
        if (j + 2 < self.length):
            if (self.map[i+1][j+1] == player and self.map[i+2][j+2] == player):
                self.winning_cells = [(i,j), (i+1,j+1), (i+2,j+2)]
                return True

        # left diagonal
        if (j - 2 >= 0):
            if (self.map[i+1][j-1] == player and self.map[i+2][j-2] == player):
                self.winning_cells = [(i,j), (i+1,j-1), (i+2,j-2)]
                return True

        return False

    # Check if someone win in vertical
    def vertical(self, player: str, i: int, j: int) -> bool:
        # the map must have 2 lines below i
        if (i + 2 >= self.high):
            return False

        if (self.map[i+1][j] == player and self.map[i+2][j] == player):
                self.winning_cells = [(i,j), (i+1,j), (i+2,j)]
                return True

        return False

    # Check if someone win in horizontal
    def horizontal(self, player: str, i: int, j:int) -> bool:    
        # the map must have 2 cells next to j
        if (j + 2 >= self.length):
            return False

        if (self.map[i][j+1] == player and self.map[i][j+2] == player):
            self.winning_cells = [(i,j), (i,j+1), (i,j+2)]
            return True

        return False

    # Check if the game is ended by a win or draw.
    def check_state(self) -> None:
        i = 0
        count = 0
        for i in range (self.high):
            j = 0
            for j in range (self.length):
                if (self.map[i][j] == "X" and (self.diagonal("X", i, j) or self.vertical("X", i, j) or self.horizontal("X", i, j))):
                    self.winner = self.players[0]
                    raise GameOver("Player one win.")
                
                if (self.map[i][j] == "O" and (self.diagonal("O", i, j) or self.vertical("O", i, j) or self.horizontal("O", i, j))):
                    self.winner = self.players[1]
                    raise GameOver("Player two win.")

                if (self.map[i][j] == "/" and (self.diagonal("/", i, j) or self.vertical("/", i, j) or self.horizontal("/", i, j))):
                    self.winner = self.players[2]
                    raise GameOver("Player three win.")

                if (self.map[i][j] == "0"):
                    count += 1

        if (count == 0):
            self.is_draw = True
            raise GameOver("Draw")


# ---- GAME GESTION ----

    # Update the state of the map
    def apply_move(self, player_id, col, row) -> None:

        # check errors
        if (self.state == OFF):
            raise GameOver("Game is over")

        if (player_id != self.current_player):
            raise NotPlayerTurn("It's not your turn")

        if (type(col) is not int or type(row) is not int):
            raise InvalidMoveFormat("col and row must be integers.")

        if (col >= self.length or col < 0 or row >= self.high or row < 0):
            raise OutOfBound("You are out of bounds.")

        if (self.map[row][col] != "0"):
            raise NotAvaible("A player already played on this case.")

        # update the map
        match self.current_player:
            case 0:
                self.map[row][col] = "X"
            case 1:
                self.map[row][col] = "O"
            case 2:
                self.map[row][col] = "/"

        # supress the cell in the availables
        self.available_cells.remove((row, col))

        # check if a player won
        try:
            self.check_state()
        except GameOver as e:
            self.available_cells.clear()
            self.state = OFF

        # update the player's turn
        self.current_player = (self.current_player + 1) % self.number_of_player
