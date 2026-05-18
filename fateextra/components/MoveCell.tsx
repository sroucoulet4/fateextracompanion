import { StyleSheet, View, Text } from "react-native";

export function MoveCell({ move }: { move: string }) {
  const getMoveColor = (move: string): string => {
    switch (move) {
      case "B": return "mediumpurple";
      case "A": return "firebrick";
      case "G": return "green";
      case "S": return "royalblue";
      case "SA": return "dodgerblue";
      case "SS": return "lightblue";
      case "EX": return "gold";
      case "W": return "gray";
      default: return "white";
    }
  };
  const getFontColor = (move: string): string => {
    switch (move) {
      case "B": return "white";
      case "A": return "black";
      case "G": return "black";
      case "S": return "white";
      case "SA": return "black";
      case "SS": return "black";
      case "EX": return "black";
      case "W": return "black";
      default: return "black";
    }
  };

  const backgroundColor = getMoveColor(move);
  const color = getFontColor(move)

  return (
    <View style={[styles.cell, { backgroundColor }]}>
      <Text style={[styles.text]}>{move}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    cell:{
        padding:5,
        width:50,
        height:50,
        alignItems:"center",
        // marginHorizontal:1,
        justifyContent:"center",
        borderRadius:5
        
    },
    text:{
        fontWeight:"bold",
        fontSize:30
    }
})