import React, {useEffect, useState} from "react";
import {IDog} from "@/types/dog.interface";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Button, FlatList, TextInput, View, Text, StyleSheet} from "react-native";
import DogItem from "@/components/dog-item";

export default function DogList() {
    const [dogs, setDogs] = useState<IDog[]>([]);

    const [nickname, setNickname] = useState('');
    const [age, setAge] = useState('');

    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        const loadDogs = async () => {
            const savedDogs = await AsyncStorage.getItem('dogs');
            if(savedDogs) {
                setDogs(JSON.parse(savedDogs));
            }
        }

        loadDogs();
    }, []);

    useEffect(() => {
        const savedDogs = async () => {
            await AsyncStorage.setItem('dogs', JSON.stringify(dogs));
        }

        savedDogs()
    }, [dogs]);

    const addDog = () => {
        if(nickname.trim() === '' || age.trim() === '') return;

        const newDog: IDog = {
            id: Date.now(),
            nickname,
            age: Number(age)
        };

        setDogs((prev: IDog[]) => [newDog, ...prev]);
        setNickname('');
        setAge('');
    };

    const deleteDog = (id: number) => {
        setDogs((prev: IDog[]) => prev.filter(dog => dog.id !== id));
    };

    const startEditing = (dog: IDog) => {
        setEditingId(dog.id);
        setNickname(dog.nickname);
        setAge(String(dog.age));
    };

    const saveEditedDog = () => {
        if(!nickname.trim() || !age.trim() || !editingId) return;

        setDogs((prev: IDog[]) => prev.map((dog: IDog) =>
            dog.id === editingId
                ?
                    {
                        ...dog,
                        nickname,
                        age: Number(age)
                    }
                :   dog))

        setNickname('');
        setAge('');
        setEditingId(null);
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={nickname}
                    onChangeText={setNickname}
                    placeholder={'Кличка...'}
                />
                <TextInput
                    style={styles.input}
                    value={age}
                    onChangeText={setAge}
                    placeholder={'Возраст...'}
                    keyboardType={'numeric'}
                />
                <Button
                    title={editingId ? 'Сохранить' : 'Добавить'}
                    onPress={editingId ? saveEditedDog : addDog}
                    disabled={!nickname.trim() || !age.trim()}
                />
            </View>

            <FlatList
                data={dogs}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                    <DogItem
                        dog={item}
                        onDelete={deleteDog}
                        onEdit={startEditing}
                    />
                )}
            />

            <View style={styles.stats}>
                <Text>Всего: {dogs.length}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 10
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 4,
        padding: 10
    },
    stats: {
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
        alignItems: 'center'
    }
})
