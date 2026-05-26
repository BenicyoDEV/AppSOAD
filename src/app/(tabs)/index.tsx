import { StyleSheet, Text, View, Image, Button, ScrollView } from "react-native"

export default function Index(){
    return (
<ScrollView 
    style={styles.body}
    contentContainerStyle={styles.container}
>


        <View style={styles.logo}>
             <Image 
                    source={require("./imagens/Soad_logoBranco.png")}
                    style={styles.imagem}
                />
        </View>

        <View style={styles.posadesivo1}>
            <Image
                source={require("./imagens/maovermelha2.png")}
                style={styles.imgadesivo1}
            />
        </View>


        <Text style={styles.texto}>© 2025 Benícyo Mineiro de Oliveira</Text>

</ScrollView>
    )
}

const styles = StyleSheet.create({

  body: {
    backgroundColor: "black",
    flex: 1,
},

    logo: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 60,
    },

posadesivo1: {
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: 60,
    marginBottom: 20,
},

imgadesivo1: {
    width: "95%",
    height: 350,
},


    imagem: {
       width: 360,
        height: 55,
    },
    
    container: {
    flexGrow: 1,
    justifyContent: "space-between",
},

  texto: {
    fontSize: 16,
    color: "white",
    marginBottom: 20,
    alignSelf: "flex-end",
    marginRight: 10
}

})
