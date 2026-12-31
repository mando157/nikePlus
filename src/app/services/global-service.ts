import { Service } from '@angular/core';

@Service()
export class GlobalService {

    public pages = [
        {
            id: 1,
            name: "Nike Apex Court Mid - Forest Green",
            subtitle: "Bold Nature",
            description:
                "A striking forest green sneaker featuring warm golden accents and a contrasting gum sole. Its earthy color combination delivers a distinctive athletic look with a refined touch, perfect for standing out on and off the court.",
            images: {
                background: "bg-1.png",
                swoosh: "c1.png",
                logo: "nike-1.png",
                product: "shose-1.png",
                text: 'text-1.png',
            },
            colors: {
                primary: "#174B38",
                secondary: "#D6B45C",
                accent: "#E8D9B5"
            }
        },
        {
            id: 2,
            name: "Nike Apex Court Mid - Crimson Black",
            subtitle: "Power in Motion",
            description:
                "A sleek black sneaker enhanced with bold crimson red details. Its powerful contrast creates an aggressive sporty aesthetic, bringing confidence and attitude to every step.",
            images: {
                background: "bg-2.png",
                swoosh: "c2.png",
                logo: "nike-2.png",
                product: "shose-2.png",
                text: 'text-2.png',
            },
            colors: {
                primary: "#D52D3A",
                secondary: "#202124",
                accent: "#BFC1C5"
            }
        },
        {
            id: 3,
            name: "Nike Apex Court Mid - Electric Blue",
            subtitle: "Electric Energy",
            description:
                "A modern black sneaker highlighted by vibrant electric blue accents. The dynamic color combination delivers a futuristic athletic appearance while maintaining a clean and versatile design.",
            images: {
                background: "bg-3.png",
                swoosh: "c3.png",
                logo: "nike-3.png",
                product: "shose-3.png",
                text: 'text-3.png',
            },
            colors: {
                primary: "#1685E8",
                secondary: "#171D2B",
                accent: "#A9C9EB"
            }
        },
        {
            id: 4,
            name: "Nike Apex Court Mid - Sunset Orange",
            subtitle: "Fresh Attitude",
            description:
                "A crisp white sneaker featuring energetic sunset orange accents. Its fresh appearance and warm color contrast create a vibrant, modern style that effortlessly complements any sportswear outfit.",
            images: {
                background: "bg-4.png",
                swoosh: "c4.png",
                logo: "nike-4.png",
                product: "shose-4.png",
                text: 'text-4.png',
            },
            colors: {
                primary: "#F07855",
                secondary: "#F4F3EF",
                accent: "#D9D9D5"
            }
        },
        {
            id: 5,
            name: "Nike Apex Court Mid - Royal Purple",
            subtitle: "Own Your Style",
            description:
                "A rich royal purple sneaker complemented by clean white details. This distinctive colorway blends bold personality with a refined athletic silhouette, creating a stylish statement for everyday wear.",
            images: {
                background: "bg-5.png",
                swoosh: "c5.png",
                logo: "nike-5.png",
                product: "shose-5.png",
                text: 'text-5.png',
            },
            colors: {
                primary: "#49317D",
                secondary: "#F5F3FA",
                accent: "#B8A6D8"
            }
        }
    ];


}
