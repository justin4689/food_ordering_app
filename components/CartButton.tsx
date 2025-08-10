import { images } from "@/constants";
import { TouchableOpacity, Image, View ,Text } from "react-native";


 export default function CartButton() {
    const  totalItems = 10
    return (
          <TouchableOpacity className="cart-btn" onPress={()=> alert("Cart")}>
            <Image source={images.bag} className="size-5" resizeMode="contain" />

            {totalItems > 0 && (
                <View className="cart-badge">
                    <Text className="small-bold text-white">{totalItems}</Text>
                </View>
            )}
        </TouchableOpacity>

    
    );
}