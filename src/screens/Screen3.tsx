import React from 'react'
import { Text, View, StatusBar, Image} from 'react-native'
import { stylesGlobal } from '../theme/appTheme'
import { TitleComponent } from '../components/TitleComponent'
import { BodyComponent } from '../components/BodyComponent'
import { useNavigation } from '@react-navigation/native'

export const Screen3 = () => {
    const navigation = useNavigation<any>();
    return (
    < View>
            <TitleComponent title='Screen4' />

            <BodyComponent>
                <Image source={require('../image/fantasma.png')}
                    style={stylesGlobal.logo} 
                    resizeMode='cover'/>
                <Text style={stylesGlobal.titleWelcome} >Carro</Text>
            </BodyComponent>
        </View>
    )
}


