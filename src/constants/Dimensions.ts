import {Dimensions} from "react-native";

const screenWidth = Dimensions.get("window").width;

export const tableRowWidth = screenWidth - 45;
export const containerWidth = screenWidth - 40;
export const inWidth = screenWidth - 60;
export const cardLabelWidth = (screenWidth/2)-60;
export const cardTextWidth = screenWidth - 80;