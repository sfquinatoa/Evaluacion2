import React from 'react'
import {  View} from 'react-native'
import { TitleComponent } from '../components/TitleComponent'
import { BodyComponent } from '../components/BodyComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { useNavigation } from '@react-navigation/native'

export const LoginScreen = () => {
    const navigation = useNavigation<any>();
    return (
    < View>
            <TitleComponent title='Bienvenidos' />
            <BodyComponent>

                <ButtonComponent buttonText='Imagen1'
                    onPress={() => navigation.navigate('Screen2')}
                />
                <ButtonComponent buttonText='Imagen2'
                    onPress={() => navigation.navigate('Screen3')}
                />
                <ButtonComponent buttonText='>='
                    onPress={() => navigation.navigate('Screen4')}
                />
                <ButtonComponent buttonText='<='
                    onPress={() => navigation.navigate('Screen5')}
                />
            </BodyComponent>
        </View>
    )
}


