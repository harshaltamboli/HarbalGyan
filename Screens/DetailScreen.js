// import { View, Text, Image, ScrollView } from 'react-native';
// import React from 'react';

// const DetailScreen = ({ route }) => {
//   const { plant } = route.params;

//   return (
//     <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
//       <View style={{ alignItems: 'center', padding: 20 }}>
//         <Image
//           source={plant.img}
//           style={{ width: 250, height: 250, marginBottom: 20, borderRadius: 12 }}
//         />
//         <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 15 }}>
//           {plant.title}
//         </Text>
//         <Text style={{ fontSize: 16, lineHeight: 24, textAlign: 'justify' }}>
//           {plant.description}
//         </Text>
       
//       </View>
//     </ScrollView>
//   );
// };

// export default DetailScreen;


import { View, Text, Image, ScrollView } from 'react-native';
import React from 'react';

const DetailScreen = ({ route }) => {
  const { item } = route.params; // 👈 plant ki jagah item

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ alignItems: 'center', padding: 20 }}>
        <Image
          source={item.img}
          style={{ width: 250, height: 250, marginBottom: 20, borderRadius: 12 }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 15 }}>
          {item.title}
        </Text>
        <Text style={{ fontSize: 16, lineHeight: 24, textAlign: 'justify' }}>
          {item.description}
        </Text>
      </View>
    </ScrollView>
  );
};

export default DetailScreen;
