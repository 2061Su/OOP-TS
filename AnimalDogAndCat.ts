class Animal {
    makeSound(): void {
        console.log("Animal makes a sound.");
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Dog says Woof!");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Cat says Meow!");
    }
}

const dog = new Dog();
const cat = new Cat();

dog.makeSound();
cat.makeSound();