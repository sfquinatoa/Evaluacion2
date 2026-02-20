import React from 'react'
import { Text, View, StatusBar, Image} from 'react-native'
import { stylesGlobal } from '../theme/appTheme'
import { TitleComponent } from '../components/TitleComponent'
import { BodyComponent } from '../components/BodyComponent'
import { useNavigation } from '@react-navigation/native'
import { ButtonComponent } from '../components/ButtonComponent'

export const Screen2 = () => {
    const navigation = useNavigation<any>();
    return (
    < View>
            <TitleComponent title='Screen3' />
            <BodyComponent>
              <ButtonComponent buttonText='Imagen2'
                                  onPress={() => navigation.navigate('Screen3')}/>
                <Image source={require('../image/carro.png')}
                    style={stylesGlobal.logo} 
                    resizeMode='cover'/>
                <Text style={stylesGlobal.titleWelcome} >Carro</Text>
                
          
            </BodyComponent>
            
        </View>
    )
}

