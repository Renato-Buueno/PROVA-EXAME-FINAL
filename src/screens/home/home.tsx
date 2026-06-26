import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Image, View } from "react-native";
import { styles } from "./styles";

interface IList {
  image: string[];
  id: number;
  name: string;
  description: string;
  years: number;
  contact: string;
  address: string;
  gender: any;
  size: any;
}

export const Home = () => {
  const [valueApi, setValueApi] = useState<IList[]>([]);

  const requestAPI = async () => {
    await axios
      .get("https://api.thecatapi.com/v1/images/search")
      .then((resp) => {
        setValueApi(resp.data);
      });
  };

  useEffect(() => {
    requestAPI();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        style={{
          height: 200,
          width: 200,
        }}
        source={{ uri: valueApi[0]?.url ?? "https://cdn2.thecatapi.com/images/3q.jpg" }}
      />

      <Button title="ver gato" onPress={requestAPI} />
    </View>
  );
};
