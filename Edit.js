import React, {useState} from 'react';
import {View, Text, Button, TextInput, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data.js";

const Edit = ({navigation, route}) => {
    const [letter, setLetter] = useState('route.params.key');
    const [type, setType] = useState('route.params.type');

    return (
        <View style={{marginTop:30}}>
            <Text>Letter </Text>
            <TextInput
                maxLength={1}
                style={{borderWidth: 1, borderColor: "grey"}}
                onChangeText={(text) => {
                    setLetter(text)
                }}
            />
            <Picker
                onValueChange={(value) => setType(value)}
            >
                <Picker.Item label="Choose An Answer" value="Choose An Answer"/>
                <Picker.Item label="Vowels" value="Vowels"/>
                <Picker.Item label="Consonants" value="Consonants"/>
            </Picker>
            <Button
                title="Save"
                onPress={() => {
                    let item = {key: letter};
                    let indexnum = 1;
                    if (type == "Vowels") {
                        indexnum = 0;
                    }

                    datasource[indexnum].data[route.params.index.key] = letter;
                    navigation.navigate('Home');
                }}
            />
            <Button title='Delete' onPress={() => {
                let indexnum = 1;
                if (route.params.type === "Vowels") {
                    indexnum = 0;
                }
                Alert.alert('Confirm Delete', 'Are you sure?', [
                    {
                        text: 'Yes', onPress: () => {
                            datasource[indexnum].data.splice(route.params.index, 1);
                            navigation.navigate('Home');
                        }},
                    {text: 'No'}]);
            }} />


        </View>
    );
};

export default Edit;