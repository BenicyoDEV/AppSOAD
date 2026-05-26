import { StyleSheet, Text, View, Image, ScrollView, Linking, Pressable } from "react-native"

export default function Discografia(){

 const linkToc = () => {
        Linking.openURL("https://open.spotify.com/album/6jWde94ln40epKIQCd8XUh")
    }

 const linkSys = () => {
        Linking.openURL("https://open.spotify.com/album/4T0mAffZnPKUW2QTcSX5zG")
    }

 const linkHyp = () => {
        Linking.openURL("https://open.spotify.com/album/3QxX3NbWyLlLG6lP1xveL3")
    }

 const linkMez = () => {
        Linking.openURL("https://open.spotify.com/album/0cn6MHyx4YuZauaB7Pb66o")
    }

 const linkSte = () => {
        Linking.openURL("https://open.spotify.com/album/6lA1sGw7eCv27bcpd5E0wT")
    }

    return (



<ScrollView style={styles.body}>


        <View style={styles.logo}>
             <Image 
                    source={require("./imagens/discografia.png")}
                    style={styles.logoimg}
                />
        </View>



<View style={styles.albuns}>


<Pressable onPress={linkToc}>
    <View style={styles.album}>

            <Image
                source={require("./imagens/album1.jpg")}
                style={styles.albumimg}
            />
        
<View style={styles.blocotexto}>
        <Text style={styles.texto}>
            Toxicity
        </Text>
         <Text style={styles.texto}>
            Lançamento: 2001
        </Text>
         <Text style={styles.texto}>
            Músicas: 14
        </Text>
        <Text style={styles.texto}>
            Duração: 44min 1s
        </Text>
</View>


    </View>
</Pressable>


<Pressable onPress={linkHyp}>
        <View style={styles.album}>

            <Image
                source={require("./imagens/album2.png")}
                style={styles.albumimg}
            />
        
<View style={styles.blocotexto}>
        <Text style={styles.texto}>
            System of a Down
        </Text>
         <Text style={styles.texto}>
            Lançamento: 1998
        </Text>
         <Text style={styles.texto}>
            Músicas: 13
        </Text>
        <Text style={styles.texto}>
            Duração: 41min 26s
        </Text>
</View>


    </View>
</Pressable>


<Pressable onPress={linkHyp}>
    <View style={styles.album}>

            <Image
                source={require("./imagens/album3.jpeg")}
                style={styles.albumimg}
            />
        
<View style={styles.blocotexto}>
        <Text style={styles.texto}>
            Hypnotize
        </Text>
         <Text style={styles.texto}>
            Lançamento: 2005
        </Text>
         <Text style={styles.texto}>
            Músicas: 12
        </Text>
        <Text style={styles.texto}>
            Duração: 39min 48s
        </Text>
</View>


    </View>
</Pressable>


<Pressable onPress={linkMez}>
    <View style={styles.album}>

            <Image
                source={require("./imagens/album4.jpeg")}
                style={styles.albumimg}
            />
        
<View style={styles.blocotexto}>
        <Text style={styles.texto}>
            Mezmerize
        </Text>
         <Text style={styles.texto}>
            Lançamento: 2005
        </Text>
         <Text style={styles.texto}>
            Músicas: 11
        </Text>
        <Text style={styles.texto}>
            Duração: 36min 12s
        </Text>
</View>


    </View>
</Pressable>


<Pressable onPress={linkSte}>
    <View style={styles.album}>

            <Image
                source={require("./imagens/album5.jpeg")}
                style={styles.albumimg}
            />
        
<View style={styles.blocotexto}>
        <Text style={styles.texto}>
            Steal This Album!
        </Text>
         <Text style={styles.texto}>
            Lançamento: 2002
        </Text>
         <Text style={styles.texto}>
            Músicas: 16
        </Text>
        <Text style={styles.texto}>
            Duração: 44min 36s
        </Text>
</View>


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

    logo: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 50,
    },

       logoimg: {
        width: "90%",
        height: 90,
    },

           albuns: {
            marginTop: 40,
            marginLeft: 15,
    },


       album: {
        alignItems: "center",
        flexDirection: "row",
        marginTop: 20,
    },

    albumimg: {
        width: 160,
        height: 160,
        borderRadius: 10,
    },

    blocotexto: {
flexDirection: "column",
},

  texto: {
    fontSize: 19,
    color: "white",
    marginLeft: 20
}

})
