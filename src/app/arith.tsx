import { Button } from "expo-router/build/react-navigation";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const Arith = () => {
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);
    const [z, setZ] = useState(0);
    
    function reset() {
        setX('');
        setY('');
        setZ(0);
    }

    return(
        <View>
            <View> {/*Result View*/}
                <Text style={{fontSize:28, fontWeight: 'bold',
                        backgroundColor:'aqua'}}>Result:</Text>
                <Text style={{fontSize:28, color: 'white',
                        backgroundColor: '#47F'
                }}>{z}</Text>
            </View>
            <View>
                <TextInput keyboardType="number-pad"
                    placeholder="Enter number(x)"
                    value={x}
                    onChangeText={(text)=>setX(text)}    
                />
                <TextInput keyboardType="number-pad"
                    placeholder="Enter number(y)"
                    value={y}
                    onChangeText={(text)=>setY(text)}    
                />
                <TextInput />
            </View>
            <View style={styles.button_pack}>
                <Button title="ADD" style={{
                    backgroundColor: '#47f',
                    color: 'white',
                    fontSize: 28,
                }}
                    onPress={()=> setZ((Number(x) + Number(y)))} />
                <Button title="SUB"
                    onPress={()=> setZ((Number(x) - Number(y)))} />
                <Button title="RESET"
                    onPressIn={reset} />
            </View>
        </View>
    )
}
export default Arith;

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#F5F5F5',
    },
    result: {
        flex: 1,
        backgroundColor: '#CFC',
        padding: 20,
        borderRadius: 10,
        borderColor: 'black',
        marginVertical: 20,
    },
    input: {
        flex: 1,
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
        padding: 10,
        borderRadius: 5,
    },
    button_pack: {
        flex: 1,
        height: 20,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        backgroundColor: '#DDD',
        padding: 20,
        borderRadius: 10,
        borderColor: 'black',
    }
})
