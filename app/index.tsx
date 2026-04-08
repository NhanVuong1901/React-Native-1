import {
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const handleAddToCart = () => {
    Alert.alert("Cart", "Added to cart!");
  };

  const handleOrderNow = () => {
    Alert.alert("Order", "Order placed!");
  };

  const handleViewDetails = () => {
    Alert.alert("Details", "More details about this dish");
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Mini Restaurant Menu</Text>
      <Text style={styles.subtitle}>React Native Homework Project</Text>

      {/* Card */}
      <View style={styles.card}>
        {/* Image */}
        <Image
          source={require("../assets/images/image.png")}
          style={styles.image}
        />

        {/* Content */}
        <View style={styles.content}>
          {/* Name */}
          <Text style={styles.name}>Grilled Salmon Bowl</Text>

          {/* Description */}
          <Text style={styles.description} numberOfLines={2}>
            Fresh grilled salmon served with rice, avocado, vegetables, and
            signature sauce. Healthy, delicious...
          </Text>

          {/* Price + Badge */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>$12.99</Text>
            <Text style={styles.badge}>BEST SELLER</Text>
          </View>

          {/* Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
              <Text style={styles.btnText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.orderBtn} onPress={handleOrderNow}>
              <Text style={styles.btnText}>Order Now</Text>
            </TouchableOpacity>
          </View>

          {/* View Details */}
          <TouchableOpacity
            style={styles.detailBtn}
            onPress={handleViewDetails}>
            <Text style={styles.detailText}>VIEW DETAILS</Text>
          </TouchableOpacity>

          {/* Platform */}
          <Text style={styles.platformText}>
            Special layout for {Platform.OS}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#777",
    marginBottom: 15,
  },

  card: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 6,
  },

  image: {
    width: "100%",
    height: 150,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  price: {
    color: "#e74c3c",
    fontSize: 20,
    fontWeight: "bold",
  },

  badge: {
    backgroundColor: "#f4e1b5",
    color: "#b07d00",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: "bold",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  cartBtn: {
    flex: 1,
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 10,
    marginRight: 6,
    alignItems: "center",
  },

  orderBtn: {
    flex: 1,
    backgroundColor: "#16a34a",
    padding: 12,
    borderRadius: 10,
    marginLeft: 6,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
  },

  detailBtn: {
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  detailText: {
    color: "#fff",
    fontWeight: "600",
  },

  platformText: {
    marginTop: 10,
    textAlign: "center",
    color: "#999",
    fontSize: 12,
  },
});
