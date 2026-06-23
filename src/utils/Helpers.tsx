import {ImageSourcePropType} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {ViewStyle} from "react-native/Libraries/StyleSheet/StyleSheetTypes";
import {IUnit} from "@/constants/DataScheme";

const ui_buttons_images: Record<string, ImageSourcePropType>= {
    prev: require('@/assets/images/comp/ui_button_prev.png'),
    prev_pressed: require('@/assets/images/comp/ui_button_prev_pressed.png'),
    menu: require('@/assets/images/comp/ui_button_menu.png'),
    menu_pressed: require('@/assets/images/comp/ui_button_menu_pressed.png'),
    search: require('@/assets/images/comp/ui_button_search.png'),
    search_pressed: require('@/assets/images/comp/ui_button_search_pressed.png'),
    clear: require('@/assets/images/comp/ui_buttonX.png'),
    clear_pressed: require('@/assets/images/comp/ui_buttonX_pressed.png'),
};


export const getImageAsset = (name: string, isPressed:boolean=false):ImageSourcePropType => {
    const path = `${name}${isPressed ? '_pressed' : ''}`
    if (Object.hasOwn(ui_buttons_images, path)){
        return ui_buttons_images[path] ;
    } else {
        if (isPressed){
            const assetWithoutPressed:ImageSourcePropType = getImageAsset(name, false)
            if (assetWithoutPressed)
                return assetWithoutPressed;
        }
        throw new Error(`Unable to get image asset: ${name}`);
    }
};

export const getSaveInsetsViewStyle = ():ViewStyle =>{
    const insets = useSafeAreaInsets();
    return {paddingTop:insets.top, paddingRight:insets.right, paddingLeft:insets.left, paddingBottom: insets.bottom};
};

export const getGeneralInfo = (unit:IUnit):Array<string> => {
    const result:Array<string> = [`Points:${unit.points.base}`,`Faction:${unit.faction}`];
    if (unit.invuln_save) result.push(`Invul:${unit.invuln_save}`);
    return result
}