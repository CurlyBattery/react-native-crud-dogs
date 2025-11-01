import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {IDog} from "@/types/dog.interface";

export default function DogItem({dog, onDelete, onEdit}:
    {
        dog: IDog,
        onDelete: (id: number) => void,
        onEdit: (dog: IDog) => void
    })
{
    return (
        <View style={styles.item}>
            <Text style={styles.text} >{dog.nickname}</Text>
            <Text style={styles.text} >Возраст: {dog.age}</Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    onPress={() => onEdit(dog)}
                >
                    <Text style={styles.editButton}>✎</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => onDelete(dog.id)}
                >
                    <Text style={styles.deleteButton}>✖</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#fff'
    },
    text: {
        flex: 1,
        fontSize: 16
    },
    actions: {
        flexDirection: 'row',
        gap: 15
    },
    editButton: {
        color: '#4A90E2',
        fontSize: 18
    },
    deleteButton: {
        color: '#FF6B6B',
        fontSize: 18
    }
})