import { DropdownItem } from "@/types/DropdownItem";
import { Pattern } from "@/types/Enemy";
import { StyleSheet, Text, View } from "react-native";
import { MoveCell } from "./MoveCell";

interface ResultsProps {
	patterns: Pattern[] | undefined;
	userSelection: DropdownItem[];
}

export function ResultList({ patterns, userSelection }: ResultsProps) {
	if (patterns === undefined) {
		return <Text>Select an enemy, and fill in known actions.</Text>;
	}
	if (patterns.length === 0) {
		return <Text>No results!</Text>;
	}

	let i = -1;

	console.log("\n-------------------------------------\n - so says ResultList.tsx")

	return patterns.map((pattern) => {
		i++;

		let concreteMatch = false;

		for (let index = 0; index < userSelection.length; index++) {
			const patternKey = `move${index + 1}` as keyof Pattern;
			// console.log(userSelection[index].value, pattern[patternKey])
			if (userSelection[index].value === pattern[patternKey]) {
				concreteMatch = true;
				// console.log("\tthis entry is marked as safe")
			} else if (userSelection[index].value === "S" && (pattern[patternKey] === "SS" || pattern[patternKey] === "SA")){
                concreteMatch = true;
                // console.log("\tthis SA or SS entry is safe")
            }  
			else {
                // console.log("\tnot marked as safe")
            }
		}
		//if concreteMatch does not get flipped to true, this means it's only a possible wildcard match - I am not sure if this would be a match in-game because I don't know how the * works on the website this data is from
		// console.log("--")

		return (
			<View
				key={i}
				style={[
					styles.resultListItem,
					concreteMatch === false ? styles.caution : styles.safe,
				]}
			>
				{/* <Text>
				    {pattern.move1} | {pattern.move2} | {pattern.move3} | {pattern.move4} |{" "}
    				{pattern.move5} | {pattern.move6}
				</Text> */}
                <MoveCell move={pattern.move1 as string} />
                <MoveCell move={pattern.move2 as string} />
                <MoveCell move={pattern.move3 as string} />
                <MoveCell move={pattern.move4 as string} />
                <MoveCell move={pattern.move5 as string} />
                <MoveCell move={pattern.move6 as string} />
			</View>
		);
	});
}

const styles = StyleSheet.create({
	caution: {
		backgroundColor: "orange",
	},
	safe: {},
	resultListItem: {
        flexDirection:"row",
        padding: 3,
        // marginVertical:1
        // borderWidth:1
    },
});
