import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import styles from "./ProductsList.module.css";

function ProductsList({ refreshTrigger }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { 
            opacity: 1, 
            scale: 1,
            transition: { duration: 0.4 }
        },
        hover: {
            scale: 1.03,
            rotate: 0.5,
            transition: { type: "spring", stiffness: 200 }
        }
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "https://torguisam.ru/api/product/oksei-all-products"
            );
            setProducts(response.data);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error("Ошибка при загрузке товаров:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]);

    if (loading) return <div className={styles.loading}>Загрузка товаров...</div>;
    if (error) return <div className={styles.error}>Ошибка: {error}</div>;
    if (products.length === 0) return <div className={styles.empty}>Товаров пока нет</div>;

    return (
        <motion.div 
            className={styles.productsListSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h2 className={styles.sectionTitle}>Созданные товары</h2>
            
            <div className={styles.productsGrid}>
                {products.map((product, index) => (
                    <motion.div 
                        key={product.id} 
                        className={styles.productCard}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        transition={{ delay: index * 0.05 }}
                    >
                        {product.image && (
                            <motion.div 
                                className={styles.productImage}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                            >
                                <img src={product.image} alt={product.name} />
                            </motion.div>
                        )}
                        <div className={styles.productInfo}>
                            <h3 className={styles.productName}>{product.name}</h3>
                            {product.price && (
                                <motion.p 
                                    className={styles.productPrice}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    ${parseFloat(product.price).toFixed(2)}
                                </motion.p>
                            )}
                            <p className={styles.productDescription}>
                                {product.description && product.description.length > 100
                                    ? product.description.substring(0, 100) + "..."
                                    : product.description || "Нет описания"}
                            </p>
                            <div className={styles.productMeta}>
                                <span className={styles.productId}>ID: {product.id}</span>
                            </div>
                        </div>
                    </motion.div> 
                ))}
            </div>
            
            <motion.div 
                className={styles.stats}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                Всего товаров: <strong>{products.length}</strong>
            </motion.div>
        </motion.div>
    );
}

export default ProductsList;