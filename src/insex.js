"use strict";

class Animals {
  static maxAge = 200;
  static maxWeight = 250000;
  static isClass(obj) {
    return obj instanceof this;
  }
  constructor(age, name, weight) {
    this.age = age;
    this.name = name;
    this.weight = weight;
  }
  move() {
    return `The ${this.name} moves in some way`;
  }
  say() {
    return `The ${this.name} says something`;
  }
  eat() {
    return `The ${this.name} eats something`;
  }
}

class Mammals extends Animals {
  static maxAge = 120;
  static maxWeight = 250000;
  constructor(age, name, weight, hasFur, milkType, pawCount) {
    super(age, name, weight);
    this.hasFur = hasFur;
    this.milkType = milkType;
    this.pawCount = pawCount;
  }
  move() {
    return `The ${this.name} runs`;
  }
  say() {
    return `The ${this.name} mammal sound`;
  }
  eat() {
    return `The ${this.name} drinks milk`;
  }
}
class Birds extends Animals {
  static maxAge = 100;
  static maxWeight = 150;
  constructor(age, name, weight, canFly, wingSpan, beakType, featherColor) {
    super(age, name, weight);
    this.canFly = canFly;
    this.wingSpan = wingSpan;
    this.beakType = beakType;
    this.featherColor = featherColor;
  }
  move() {
    return `The ${this.name} flies`;
  }
  say() {
    return `The ${this.name} sings`;
  }
  eat() {
    return `The ${this.name} pecks food`;
  }
}
class Fish extends Animals {
  static maxAge = 250;
  static maxWeight = 34000;
  constructor(age, name, weight, waterType, finCount, hasScales, gillType) {
    super(age, name, weight);
    this.waterType = waterType;
    this.finCount = finCount;
    this.hasScales = hasScales;
    this.gillType = gillType;
  }
  move() {
    return `The ${this.name} swims`;
  }
  say() {
    return `The ${this.name} bubbles/clicks/silent`;
  }
  eat() {
    return `The ${this.name} swallows food`;
  }
}

class Predators extends Mammals {
  static maxAge = 80;
  static maxWeight = 900;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    huntStyle,
    preyType,
  ) {
    super(age, name, weight, hasFur, milkType, pawCount);
    this.huntStyle = huntStyle;
    this.preyType = preyType;
  }
  move() {
    return `The ${this.name} runs after prey`;
  }
  say() {
    return `The ${this.name} roars`;
  }
  eat() {
    return `The ${this.name} eats caught  prey`;
  }
}
class Dog extends Predators {
  static maxAge = 20;
  static maxWeight = 90;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    huntStyle,
    preyType,
    breed,
    tailLength,
    isTrained,
    ownerName,
  ) {
    super(age, name, weight, hasFur, milkType, pawCount, huntStyle, preyType);
    this.breed = breed;
    this.tailLength = tailLength;
    this.isTrained = isTrained;
    this.ownerName = ownerName;
  }
  move() {
    return `The ${this.name} runs fast`;
  }
  say() {
    return `The ${this.name} barks`;
  }
  eat() {
    return `The ${this.name} eats dog food or meat`;
  }
}

class Whales extends Mammals {
  static maxAge = 110;
  static maxWeight = 190000;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    swimSpeed,
    oceanRegion,
  ) {
    super(age, name, weight, hasFur, milkType, pawCount);
    this.swimSpeed = swimSpeed;
    this.oceanRegion = oceanRegion;
  }
  move() {
    return `The ${this.name} swims using tail`;
  }
  say() {
    return `The ${this.name} sings/clicks`;
  }
  eat() {
    return `The ${this.name} eats fish/krill`;
  }
}
class Dolphin extends Whales {
  static maxAge = 50;
  static maxWeight = 400;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    swimSpeed,
    oceanRegion,
    jumpHeight,
    friendlinessLevel,
  ) {
    super(
      age,
      name,
      weight,
      hasFur,
      milkType,
      pawCount,
      swimSpeed,
      oceanRegion,
    );
    this.jumpHeight = jumpHeight;
    this.friendlinessLevel = friendlinessLevel;
  }
  move() {
    return `The ${this.name} swims fast and jumps`;
  }
  say() {
    return `The ${this.name} whistles/clicks`;
  }
  eat() {
    return `The ${this.name} eats caught fish or given by human`;
  }
}

class Primates extends Mammals {
  static maxAge = 70;
  static maxWeight = 250;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    socialLevel,
    intelligenceLevel,
    treeClimbing,
  ) {
    super(age, name, weight, hasFur, milkType, pawCount);
    this.socialLevel = socialLevel;
    this.intelligenceLevel = intelligenceLevel;
    this.treeClimbing = treeClimbing;
  }
  move() {
    return `The ${this.name} climbs/walks`;
  }
  say() {
    return `The ${this.name} communicates with calls`;
  }
  eat() {
    return `The ${this.name} eats varied food`;
  }
}
class Human extends Primates {
  static maxAge = 122;
  static maxWeight = 250;
  constructor(
    age,
    name,
    weight,
    hasFur,
    milkType,
    pawCount,
    socialLevel,
    intelligenceLevel,
    treeClimbing,
    languageSpoken,
    selfAwareness,
  ) {
    super(
      age,
      name,
      weight,
      hasFur,
      milkType,
      pawCount,
      socialLevel,
      intelligenceLevel,
      treeClimbing,
    );
    this.languageSpoken = languageSpoken;
    this.selfAwareness = selfAwareness;
  }
  move() {
    return `The ${this.name} walks upright`;
  }
  say() {
    return `The ${this.name} speaks languages`;
  }
  eat() {
    return `The ${this.name} eats different prepared food`;
  }
}
const crocodile = new Animals(70, "Crocodile", 500);
const elephant = new Animals(60, "Elephant", 6000);
const wolf = new Mammals(12, "Wolf", 70, true, "milk", 4);
const tiger = new Mammals(15, "Tiger", 220, true, "milk", 4);
const salmon = new Fish(4, "Salmon", 5, "freshwater", 6, true, "standard");
const shark = new Fish(25, "Shark", 1100, "saltwater", 8, true, "large");
const parrot =new Birds(  2,
  "Parrot",
  1.5,
  true,
  0.4,
  "hooked",
  "green")
const eagle = new Birds(15, "Eagle", 6, true, 2.1, "sharp", "brown");
const lion = new Predators(
  14,
  "Lion",
  250,
  true,
  "milk",
  4,
  "pack hunting",
  "zebra",
);

const leopard = new Predators(
  12,
  "Leopard",
  90,
  true,
  "milk",
  4,
  "ambush",
  "deer",
);

const rex = new Dog(
  5,
  "Rex",
  35,
  true,
  "milk",
  4,
  "guarding",
  "intruders",
  "German Shepherd",
  45,
  true,
  "John",
);

const bella = new Dog(
  3,
  "Emma",
  28,
  true,
  "milk",
  4,
  "chasing",
  "small animals",
  "Labrador",
  40,
  true,
  "Ingrid",
);

const blueWhale = new Whales(
  80,
  "Blue Whale",
  150000,
  false,
  "milk",
  0,
  50,
  "Pacific Ocean",
);

const orca = new Whales(
  35,
  "Orca",
  6000,
  false,
  "milk",
  0,
  60,
  "Atlantic Ocean",
);

const marina = new Dolphin(
  12,
  "Marina",
  250,
  false,
  "milk",
  0,
  45,
  "Indian Ocean",
  6,
  10,
);

const coral = new Dolphin(
  9,
  "Coral",
  220,
  false,
  "milk",
  0,
  40,
  "Pacific Ocean",
  5,
  9,
);

const chimpanzee = new Primates(
  18,
  "Chimpanzee",
  60,
  true,
  "milk",
  2,
  9,
  8,
  true,
);

const gorilla = new Primates(25, "Gorilla", 180, true, "milk", 2, 7, 7, false);

const helga = new Human(
  22,
  "Liv",
  58,
false,
  "milk",
  2,
  10,
  10,
  false,
  "Norwegian",
  true,
);

const sam = new Human(
  40,
  "Sam",
  72,
  false,
  "milk",
  2,
  8,
  9,
  false,
  "English",
  true,
);
console.log(orca)
console.log(marina)
console.log(helga)
console.log(sam.say());
console.log(gorilla.move());
console.log(chimpanzee.eat());
console.log(wolf.say())
console.log(blueWhale.eat())
console.log(crocodile.move())
console.log(Fish.maxAge)
console.log(Dog.maxWeight)
console.log(Whales.isClass(marina));
console.log(Birds.isClass(eagle));

console.log(Animals.isClass(coral));

console.log(Predators.isClass(leopard));
