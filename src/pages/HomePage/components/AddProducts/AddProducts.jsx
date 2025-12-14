import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import axios from "axios";
import styles from "./AddProducts.module.css";

function AddProducts({ onProductCreated }) {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        image: null,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [isFormVisible, setIsFormVisible] = useState(false);

    const fadeInVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
        exit: { opacity: 0, y: -20 } 
    };

    const hoverVariants = {
        hover: {
            scale: 1.05,
            backgroundColor: "#1a4722", 
            transition: { type: "spring", stiffness: 300 },
        },
    };

    const successAnimation = {
        animate: {
            scale: [1, 1.05, 1],
            backgroundColor: [
                "rgba(76, 175, 80, 0.1)",
                "rgba(76, 175, 80, 0.2)",
                "rgba(76, 175, 80, 0.1)"
            ],
            transition: {
                duration: 1.5,
                repeat: 1,
                repeatType: "reverse"
            }
        }
    };

    const scrollAnimation = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, delay: 0.2 }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            image: e.target.files[0],
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.description || !formData.image) {
            setMessage("Пожалуйста, заполните все поля и выберите изображение");
            setMessageType("error");
            return;
        }

        setIsSubmitting(true);
        setMessage("");

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("price", formData.price);
            data.append("description", formData.description);
            data.append("image", formData.image);

            const response = await axios.post(
                "https://torguisam.ru/api/product/create-oksei-product",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setMessage("Товар успешно создан!");
            setMessageType("success");

            setFormData({
                name: "",
                price: "",
                description: "",
                image: null,
            });

            const fileInput = document.querySelector('#image');
            if (fileInput) fileInput.value = "";

            if (onProductCreated) {
                onProductCreated();
            }

        } catch (error) {
            let errorMessage = "Ошибка при создании товара: ";
            if (error.code === "ERR_NETWORK") {
                errorMessage += "Сервер недоступен. Проверьте подключение к интернету.";
            } else if (error.response) {
                errorMessage += `${error.response.status} - ${
                    error.response.data?.message || error.response.statusText
                }`;
            } else if (error.request) {
                errorMessage += "Сервер не отвечает. Попробуйте позже.";
            } else {
                errorMessage += error.message;
            }

            setMessage(errorMessage);
            setMessageType("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleFormVisibility = () => {
        setIsFormVisible(!isFormVisible);
    };

    return (
        <motion.div 
            className={styles.addProductsSection}
            variants={scrollAnimation} 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <div className={styles.toggleButtonContainer}>
                <motion.button 
                    onClick={toggleFormVisibility} 
                    className={styles.toggleButton}
                    whileTap={{ scale: 0.95 }} 
                    variants={hoverVariants} 
                    whileHover="hover"
                >
                    {isFormVisible ? "Скрыть форму добавления" : "+ Добавить новый товар"}
                </motion.button>
            </div>

            <AnimatePresence>
                {isFormVisible && (
                    <motion.div 
                        className={styles.formContainer}
                        variants={fadeInVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <h2 className={styles.formTitle}>Добавление нового товара</h2>
                        <form onSubmit={handleSubmit} encType="multipart/form-data">
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Название товара:</label>
                                <motion.input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Введите название товара"
                                    required
                                    whileFocus={{ 
                                        scale: 1.02,
                                        boxShadow: "0 0 0 2px #205529"
                                    }}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="price">Цена:</label>
                                <motion.input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleInputChange}
                                    placeholder="Введите цену"
                                    min="0"
                                    step="0.01"
                                    required
                                    whileFocus={{ 
                                        scale: 1.02,
                                        boxShadow: "0 0 0 2px #205529"
                                    }}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="description">Описание:</label>
                                <motion.textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Введите описание товара"
                                    rows="4"
                                    required
                                    whileFocus={{ 
                                        scale: 1.02,
                                        boxShadow: "0 0 0 2px #205529"
                                    }}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="image">Изображение:</label>
                                <motion.input
                                    type="file"
                                    id="image"
                                    name="image"
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    required
                                    whileFocus={{ 
                                        scale: 1.02,
                                        boxShadow: "0 0 0 2px #205529"
                                    }}
                                />
                            </div>

                            <AnimatePresence>
                                {message && (
                                    <motion.div 
                                        className={`${styles.message} ${styles[messageType]}`}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={messageType === "success" ? "animate" : { opacity: 1, y: 0 }}
                                        variants={messageType === "success" ? successAnimation : {}}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {message}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.button 
                                type="submit" 
                                disabled={isSubmitting} 
                                className={styles.submitButton}
                                whileTap={{ scale: 0.95 }}
                                variants={hoverVariants}
                                whileHover={isSubmitting ? {} : "hover"}
                                animate={isSubmitting ? { opacity: 0.7 } : {}}
                            >
                                {isSubmitting ? "Создание..." : "Создать товар"}
                            </motion.button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default AddProducts;