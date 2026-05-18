import { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

//UNINSTALL THIS PACKAGE ^^

import enemyData from "../assets/parsedEnemyData.json";
import { Enemy, Pattern } from "@/types/Enemy";
import { DropdownItem } from "@/types/DropdownItem";
import { StateTestType } from "@/types/StateTestType";
import { ResultList } from "@/components/ResultList";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

	const emptyMoves: DropdownItem[] = [
		{
			label: "?",
			value: null,
		},
		{
			label: "?",
			value: null,
		},
		{
			label: "?",
			value: null,
		},
		{
			label: "?",
			value: null,
		},
		{
			label: "?",
			value: null,
		},
		{
			label: "?",
			value: null,
		},
	]

	const [selectedEnemy, setSelectedEnemy] = useState<StateTestType>();
	const [move1, setMove1] = useState();
	const [move2, setMove2] = useState();
	const [move3, setMove3] = useState();
	const [move4, setMove4] = useState();
	const [move5, setMove5] = useState();
	const [move6, setMove6] = useState();
	const [possiblePatterns, setPossiblePatterns] = useState<Pattern[]>()
	const [moves, setMoves] = useState<DropdownItem[]>(emptyMoves);
	const names = enemyData.map((element: Enemy) => ({
		label: element.name,
		value: element.patternOptions,
	}));

	// console.log("selected enemy", selectedEnemy);
	// console.log("moves", moves);

	useEffect(() => {
		let numberOfValidSlotsSelected: number = 0;

		for (let i = 0; i < moves.length; i++) {
			checkIfSlotIsKnown(moves[i]) && numberOfValidSlotsSelected++;
		}
		setPossiblePatterns(movesetSearch(numberOfValidSlotsSelected));
	}, [moves]);

	const movesetSearch = (amtSelected: number) => {
		// let formattedMoves: Pattern[] = []

		let temp: Partial<Pattern> = {};

		for (let i = 0; i < moves.length; i++) {
			const keyString = `move${i + 1}` as keyof Pattern;
			temp[keyString] = moves[i].label;
		}
		const fullPattern = temp as Pattern;
		// console.log("\t\tformatted", fullPattern);
		// console.log("\t\tmoves", selectedEnemy.)
		// console.log("inside of moveset search", selectedEnemy);
		// selectedEnemy !== undefined && console.log(selectedEnemy.value);

		if (selectedEnemy === undefined || selectedEnemy === null) {
			// console.log("caught in the if");
			return;
		}

		if (selectedEnemy.value === null) {
			// console.log("caught in the if");
			return;
		}

		// console.log("got through the ifs");

		// console.log("\t\tfullpattern", fullPattern);
		let results: Pattern[] = []

		selectedEnemy.value.map((item) => {
			let matchCounter: number = 0;
			let wildcardCounter: number = 0;

			console.log("--------------------------DIVIDER--------------------")

			for (let typelessKey in item) {
				const moveKey = typelessKey as keyof Pattern;
				console.log(typelessKey, item[moveKey], "|", fullPattern[moveKey]);
				if (item[moveKey] === fullPattern[moveKey]) {
					console.log("\tmatched")
					matchCounter++
				} else if (fullPattern[moveKey] !== "*" && fullPattern[moveKey] !== "?" && item[moveKey]=== "*"){
					//to allow situations in which the user presses a known move and the program allows for matches in which the known move matches a wildcard in that slot, but only in that slot
					//ex. inspire A * B B G * would count as a match for the user selecting ? G ? ? ? ?
					//but also I don't know if this can even be correct, mechanically speaking, so I am going to flag these as uncertain somehow
					console.log("\ta known move matched a wildcard")
					matchCounter++
				} else if (fullPattern[moveKey] === "*" || item[moveKey] === "*"){
					console.log("\twildcard")
					matchCounter++
					wildcardCounter++
				} else if (fullPattern[moveKey] === "?"){
					console.log("\tnot a match, but not selected")
				}
				else {
					console.log("\tNOT a match. decreasing, assuming the slots explicitly DO NOT match")
					matchCounter--
				}

				if (fullPattern[moveKey] === "S" && (item[moveKey] === "SA" || item[moveKey] === "SS")){
					console.log("\tskill match")
					matchCounter++
				}
			}
			console.log(`matchCounter - wildcardCounter (${matchCounter} - ${wildcardCounter} = ${matchCounter-wildcardCounter})`)
			//went with >= to account for wildcard matches - therefore needed a safeguard to stop matches that were made exclusively out of wildcards
			if((matchCounter >= amtSelected) && (matchCounter-wildcardCounter > 0)){
				console.log("!!!possible match!!!")
				results.push(item)
			}
			// console.log("--");
		});
		// console.log(results)
		return results
	};

	const optionsList: DropdownItem[] = [
		{
			label: "?",
			value: null,
		},
		{
			label: "B",
			value: "B",
		},
		{
			label: "A",
			value: "A",
		},
		{
			label: "G",
			value: "G",
		},
		{
			label: "S",
			value: "S",
		},
		{
			label: "EX",
			value: "EX",
		},
		{ 
			label: "W", 
			value: "W" 
		},
	];

	const checkIfSlotIsKnown = (slot: DropdownItem) => {
		// console.log("SLOT IS", slot)
		if (slot === null) {
			// console.log("move slot is null and thus unknown");
			return false;
		} else if (slot.value === null) {
			// console.log("slot value is null, ? is selected, slot is unknown");
			return false;
		} else {
			// console.log("slot is not undefined nor null and is known");
			return true;
		}
	};

	const onItemChange = () => {
		let numberOfValidSlotsSelected = 0;

		for (let i = 0; i < moves.length; i++) {
			checkIfSlotIsKnown(moves[i]) && numberOfValidSlotsSelected++;
		}
	};

	const updateMove = (index: number, item: DropdownItem) => {
		const updated = [...moves];
		updated[index] = item;
		setMoves(updated);
	};


	return (
		<SafeAreaView
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
				width: "100%",
				paddingHorizontal: 10,
			}}
		>
			<Dropdown
				style={styles.dropdown}
				data={names}
				onChange={function (item: any): void {
					// console.log(item);
					setSelectedEnemy(item);
					setMoves(emptyMoves)
				}}
				labelField={"label"}
				valueField={"value"}
				search
				searchPlaceholder="Search..."
				value={selectedEnemy}
			/>

			<View style={styles.moveView}>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove1(item);
						onItemChange();
						updateMove(0, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[0]}
					placeholder="?"
					
				/>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove2(item);
						// onItemChange();
						updateMove(1, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[1]}
					placeholder="?"
				/>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove3(item);
						// onItemChange();
						updateMove(2, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[2]}
					placeholder="?"
				/>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove4(item);
						// onItemChange();
						updateMove(3, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[3]}
					placeholder="?"
				/>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove5(item);
						// onItemChange();
						updateMove(4, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[4]}
					placeholder="?"
				/>
				<Dropdown
					style={styles.moveDropdown}
					data={optionsList}
					onChange={function (item: any): void {
						// console.log(item);
						setMove6(item);
						// onItemChange();
						updateMove(5, item);
					}}
					labelField={"label"}
					valueField={"value"}
					value={moves[5]}
					placeholder="?"
				/>
			</View>

			<ScrollView style={styles.scrollView}>
				<ResultList patterns={possiblePatterns} userSelection={moves} />
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	dropdown: {
		width: "100%",
		borderWidth: 1,
		marginVertical: 5,
		paddingHorizontal: 5,
		borderRadius: 10,
		backgroundColor: "white",
		height: 50,
		color: "black",
	},
	moveDropdown: {
		width: "16%",
		borderWidth: 1,
		marginVertical: 5,
		paddingHorizontal: 5,
		borderRadius: 10,
		backgroundColor: "white",
		height: 50,
		color: "black",
	},
	moveView: {
		width: "100%",
		// flex: 1,
		flexDirection: "row",
		justifyContent: "space-between",
	},
	scrollView:{
		// borderWidth:1,
		// borderColor:"black"
	}
});
