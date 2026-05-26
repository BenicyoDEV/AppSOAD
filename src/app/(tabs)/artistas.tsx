import { StyleSheet, Text, View, Image, Button, ScrollView } from "react-native"

export default function Artistas(){
    return (
<ScrollView style={styles.body}>



        <View style={styles.sessao}>




              <View style={styles.titulo}>
             <Image 
                    source={require("./imagens/nserj.png")}
                    style={styles.imgtitulo}
                />
        </View>  

            <Image
                source={require("./imagens/serj.jpg")}
                style={styles.imgsessao}/>
       

        <Text style={styles.texto}>Serj Adam Tankian (em armênio/arménio: 
            Սերժ Ադամ Թանկյան; romaniz.: Serzh Adam Tankyan; nascido em 
            Beirute, Líbano, em 21 de agosto de 1967) é um cantor, compositor, 
        poeta, multi-instrumentista e ativista político armeno-americano, 
        mais conhecido por ser o vocalista, tecladista e compositor da 
        banda de metal System of a Down. Ele é amplamente considerado 
        e classificado como um dos melhores vocalistas na história do 
        metal, com elogios a sua entrega incomum e sua ampla faixa vocal.</Text>
        </View>

        <View style={styles.sessao}>
              <View style={styles.titulo}>
             <Image 
                    source={require("./imagens/ndaron.png")}
                    style={styles.imgtitulo}
                />
        </View>  

            <Image
                source={require("./imagens/daron.jpg")}
                style={styles.imgsessao}/>
       

        <Text style={styles.texto}>Daron Vartan Malakian (Los Angeles, 
            18 de julho de 1975) é um cantor, compositor, multi-instrumentista 
        e produtor musical armênio-americano, mais conhecido como guitarrista 
        e vocalista de apoio da banda System of a Down, como o vocalista da 
        banda Scars on Broadway, onde é multi-instrumentista em estúdio e 
        guitarrista solo em apresentações ao vivo. Como os outros membros 
        do System of a Down, é de ascendência armênia, porém é o único 
        membro a de fato ter nascido nos Estados Unidos.</Text>
        </View>


        <View style={styles.sessao}>


              <View style={styles.titulo}>

             <Image 
                    source={require("./imagens/nshavo.png")}
                    style={styles.imgtitulo}
                />
             </View>  


            <Image
                source={require("./imagens/shavo.jpg")}
                style={styles.imgsessao}/>
       

        <Text style={styles.texto}>Shavarsh "Shavo" Odadjian (armênio: Շավարշ "Շավո" Օդաջյան;
        Erevã, 22 de abril de 1974) é um músico armênio-americano, mais conhecido como
        baixista da banda de metal alternativo System of a Down. Ele também toca baixo em um
        grupo de trap chamado North Kingsley.</Text>
        </View>



        <View style={styles.sessao}>


              <View style={styles.titulo}>

             <Image 
                    source={require("./imagens/njohn.png")}
                    style={styles.imgtitulo}
                />
             </View>  


            <Image
                source={require("./imagens/john.jpg")}
                style={styles.imgsessao}/>
       

        <Text style={styles.texto}>John Dolmayan (em armênio: Ջոն Դոլմայան; Beirute, 15 de julho 
            de 1972) é um baterista armênio-americano. Tornou-se conhecido por integrar a banda 
        System of a Down. John nasceu em uma família de origem armênia em 15 de Julho de 1973 
        no Líbano. Atualmente reside em Las Vegas, Nevada..</Text>
        </View>


</ScrollView>
    )
}

const styles = StyleSheet.create({

    body: {
        backgroundColor: "black",
        flex: 1,
    },

    sessao: {
    },

        titulo: {
         marginTop: 30,
         alignItems: "center",
    },

        imgtitulo: {
         width: "99%",
        height: 100,
        alignItems: "center",
    },


    imgsessao: {
            marginTop: 26,
            width: "99%",
        height: 300,
                alignItems: "center",
    },


  texto: {
    fontSize: 18,
    color: "white",
    marginTop: 26,
    paddingHorizontal: 16,
    lineHeight: 26
}

})
