import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const boardSize = Math.min(screenWidth * 0.9, 320);
const cellSize = boardSize / 3;

export default function GameScreen() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [player, setPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (b: (string | null)[]) => {
    const lines = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];
    for (let [a,b1,c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a];
      }
    }
    return null;
  };

  const handlePress = (i: number) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = player;
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
    } else if (!newBoard.includes(null)) {
      setWinner('Empate');
    } else {
      setPlayer(player === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setPlayer('X');
    setWinner(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Velha</Text>
      <View style={styles.board}>
        {board.map((cell, i) => (
          <TouchableOpacity key={i} style={styles.cell} onPress={() => handlePress(i)}>
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {winner && (
        <View style={styles.result}>
          <Text style={styles.resultText}>
            {winner === 'Empate' ? 'Deu empate!' : `Jogador ${winner} venceu!`}
          </Text>
          <TouchableOpacity onPress={resetGame} style={styles.button}>
            <Text style={styles.buttonText}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:
  { flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title:
  { color: 'white',
    fontSize: 22,
    marginBottom: 20
  },
  board:
  { width: boardSize,
    height: boardSize,
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  cell:
  { width: cellSize,
    height: cellSize,
    borderWidth: 1,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center'
  },
  cellText:
  { color: 'white',
    fontSize: cellSize * 0.4
  },
  result:
  { marginTop: 20,
    alignItems: 'center'
  },
  resultText:
  { color: 'white',
    fontSize: 18,
    marginBottom: 10
  },
  button:
  { backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5
  },
  buttonText:
  { color: '#000',
    fontWeight: 'bold'

  }
});