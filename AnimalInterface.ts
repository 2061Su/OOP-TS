interface Animal {
    makeSound(): void;
}

class Dog implements Animal {
    makeSound(): void {
        console.log("Dog says Woof!");
    }
}

class Cat implements Animal {
    makeSound(): void {
        console.log("Cat says Meow!");
    }
}

const dog = new Dog();
const cat = new Cat();

dog.makeSound();
cat.makeSound();