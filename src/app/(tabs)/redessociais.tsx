import { StyleSheet, Text, View, Image, ScrollView, Linking, Pressable } from "react-native"

export default function Redessociais(){

    const linkIns = () => {
        Linking.openURL("https://www.instagram.com/systemofadown/?hl=pt-br")
    }

       const linkSpo = () => {
        Linking.openURL("https://open.spotify.com/artist/5eAWCfyUhZtHHtBdNk56l1")
    }

       const linkTik = () => {
        Linking.openURL("https://www.tiktok.com/@systemofadown")
    }

      const linkYt = () => {
        Linking.openURL("https://www.youtube.com/@systemofadown")
    }

       const linkFac = () => {
        Linking.openURL("https://www.facebook.com/systemofadown/?locale=pt_BR")
    }

       const linkX = () => {
        Linking.openURL("https://x.com/systemofadown")
    }

       const linkApple = () => {
        Linking.openURL("https://music.apple.com/br/artist/system-of-a-down/462715")
    }

       const linkDee = () => {
        Linking.openURL("https://www.deezer.com/br/artist/458")
    }
    return (


<ScrollView style={styles.body}>


    <View style={styles.titulo}>
             <Image 
                    source={require("./imagens/redes.png")}
                    style={styles.imagemt}/>
    </View>

        <View style={styles.sredes}>


<Pressable onPress={linkIns}>
            <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/instagram.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Instagram
                    </Text>

            </View>
</Pressable>


<Pressable onPress={linkSpo}>
                  <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/spotify.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Spotify
                    </Text>

            </View>
</Pressable>
                  


<Pressable onPress={linkTik}>
                  <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/tiktok.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Tiktok
                    </Text>

            </View>
</Pressable>



<Pressable onPress={linkYt}>
              <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/youtube.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Youtube
                    </Text>

            </View>
</Pressable>

<Pressable onPress={linkFac}>
                   <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/facebook.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Facebook
                    </Text>

            </View>
</Pressable>


<Pressable onPress={linkX}>
              <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/x.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        X
                    </Text>

              </View>
</Pressable>


<Pressable onPress={linkApple}>
             <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/applemusic.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Apple Music
                    </Text>

            </View>
</Pressable>

<Pressable onPress={linkDee}>
             <View style={styles.umarede}>

                    <Image 
                    source={require("./imagens/deezer.png")}
                    style={styles.imagem}/>

                    <Text style={styles.texto}>
                        Deezer
                    </Text>
            </View>
</Pressable>

</View>

</ScrollView>
    )
}

const styles = StyleSheet.create({

    body: {
        backgroundColor: "black",
        flex: 1,
    },

    imagemt: {
        marginTop: 30,
        width: "90%",
        height: 80,
    },

        titulo: {
        alignItems: "center",
    },


      imagem: {
        width: 105,
        height: 105,
    },

    umarede: {
        alignItems: "center",
        flexDirection: "row",
        marginTop: 20,
    },

    sredes: {
     marginLeft: 10,
     marginTop: 20,
    },


  texto: {
    fontSize: 40,
    color: "white",
    marginLeft: 8,
}





})
