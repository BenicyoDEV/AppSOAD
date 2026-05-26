import { Tabs } from "expo-router"
import { Image } from "react-native"

export default function Layout() {
    return (
          <Tabs
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#121212", // topo
                },
                headerTintColor: "#fff", // cor do texto do topo

                tabBarStyle: {
                    backgroundColor: "#0a0a0a", // fundo da barra de baixo
                },
                tabBarActiveTintColor: "#fff", // aba ativa
                tabBarInactiveTintColor: "#888", // abas inativas
            }}
        >
                   <Tabs.Screen 
                name="index" 
                options={{ 
                    title: "Início",
                    tabBarIcon: () => (
                        <Image
                            source={require("./imagens/home.png")}
                            style={{ width: 24, height: 24 }}
                        />
                    )
                }} 
            />
            

                <Tabs.Screen 
                    name="historia" 
                    options={{
                        title: "História",
                        tabBarIcon: () => (
                        <Image
                            source={require("./imagens/livro.png")}
                            style={{ width: 24, height: 24 }}
                        />
                    )
                }} 
            />

                <Tabs.Screen 
                    name="discografia" 
                    options={{
                        title: "Discografia",
                        tabBarIcon: () => (
                        <Image
                            source={require("./imagens/discoicon.png")}
                            style={{ width: 24, height: 24 }}
                        />
                    )
                }} 
            />

                <Tabs.Screen 
                    name="artistas" 
                    options={{
                        title: "Artistas",
                        tabBarIcon: () => (
                        <Image
                            source={require("./imagens/artistaicon.png")}
                            style={{ width: 24, height: 24 }}
                        />
                    )
                }} 
            />

                  <Tabs.Screen 
                    name="redessociais" 
                    options={{
                        title: "Redes Sociais",
                        tabBarIcon: () => (
                        <Image
                            source={require("./imagens/guitaricon.png")}
                            style={{ width: 24, height: 24 }}
                        />
                    )
                }} 
            />
            
        </Tabs>
    )
}
