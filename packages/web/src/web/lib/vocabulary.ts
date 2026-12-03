const pairs = (text:string) => text.split('\n').map(line => line.split('|') as [string,string]);
export const vocabulary = {
 Animales: pairs(`dog|perro
cat|gato
rabbit|conejo
hamster|hámster
parrot|loro
turtle|tortuga
horse|caballo
cow|vaca
bull|toro
calf|ternero
pig|cerdo
sheep|oveja
goat|cabra
donkey|burro
chicken|gallina o pollo
duck|pato
goose|ganso
turkey|pavo
rooster|gallo
lion|león
tiger|tigre
leopard|leopardo
cheetah|guepardo
elephant|elefante
giraffe|jirafa
zebra|cebra
rhinoceros|rinoceronte
hippopotamus|hipopótamo
monkey|mono
gorilla|gorila
bear|oso
panda|panda
wolf|lobo
fox|zorro
deer|venado / ciervo
moose|alce
squirrel|ardilla
raccoon|mapache
mouse|ratón
rat|rata
kangaroo|canguro
koala|koala
sloth|perezoso
bat|murciélago
owl|búho
eagle|águila
hawk|halcón
pigeon|paloma
penguin|pingüino
ostrich|avestruz
flamingo|flamenco
crocodile|cocodrilo
alligator|caimán
lizard|lagarto
snake|serpiente
frog|rana
toad|sapo
fish|pez
shark|tiburón
whale|ballena
dolphin|delfín
seal|foca
octopus|pulpo
squid|calamar
crab|cangrejo
lobster|langosta
jellyfish|medusa
starfish|estrella de mar
snail|caracol
spider|araña
bee|abeja
wasp|avispa
ant|hormiga
butterfly|mariposa
mosquito|mosquito
fly|mosca
ladybug|mariquita
beetle|escarabajo`),
 Colores: pairs(`red|rojo
blue|azul
yellow|amarillo
green|verde
orange|naranja
purple|morado
pink|rosado
black|negro
white|blanco
gray|gris
brown|marrón / café
beige|beige
cream|crema
navy blue|azul marino
light blue|azul claro
dark green|verde oscuro
lime green|verde lima
turquoise|turquesa
teal|verde azulado
mint green|verde menta
olive green|verde oliva
burgundy|borgoña
coral|coral
peach|color durazno
salmon|salmón
lavender|lavanda
lilac|lila
violet|violeta
magenta|magenta
gold|dorado
silver|plateado
bronze|bronce
charcoal gray|gris carbón
mustard yellow|amarillo mostaza`),
 Frutas: pairs(`apple|manzana
banana|banano / plátano
pear|pera
orange|naranja
mandarin|mandarina
lemon|limón amarillo
lime|limón verde / lima
grapefruit|toronja / pomelo
grapes|uvas
strawberry|fresa
blueberry|arándano azul
blackberry|mora
raspberry|frambuesa
cherry|cereza
peach|durazno / melocotón
nectarine|nectarina
plum|ciruela
apricot|albaricoque / damasco
watermelon|sandía
melon|melón
pineapple|piña
mango|mango
papaya|papaya
coconut|coco
avocado|aguacate
kiwi|kiwi
passion fruit|maracuyá
sweet granadilla|granadilla
guava|guayaba
soursop|guanábana
dragon fruit|pitaya
pomegranate|granada
fig|higo
date|dátil
persimmon|caqui
lychee|lichi
star fruit|carambola
plantain|plátano de cocinar`),
 Comidas: pairs(`rice|arroz
bread|pan
toast|tostada
pasta|pasta
noodles|fideos
oatmeal|avena preparada
cereal|cereal
egg|huevo
cheese|queso
milk|leche
butter|mantequilla
yogurt|yogur
chicken|pollo
beef|carne de res
pork|carne de cerdo
ham|jamón
bacon|tocino
sausage|salchicha
fish|pescado
salmon|salmón
tuna|atún
shrimp|camarón
beans|fríjoles / frijoles
lentils|lentejas
chickpeas|garbanzos
potato|papa / patata
sweet potato|batata / camote
cassava|yuca
corn|maíz
carrot|zanahoria
lettuce|lechuga
tomato|tomate
onion|cebolla
garlic|ajo
cucumber|pepino
broccoli|brócoli
spinach|espinaca
cabbage|repollo
mushrooms|champiñones
salad|ensalada
soup|sopa
sandwich|sándwich
hamburger|hamburguesa
pizza|pizza
French fries|papas fritas
fried chicken|pollo frito
pancakes|panqueques
omelet|tortilla de huevo
mashed potatoes|puré de papa
arepa|arepa
empanada|empanada
cake|torta / pastel
cookie|galleta
ice cream|helado
honey|miel
jam|mermelada
salt|sal
sugar|azúcar
pepper|pimienta
water|agua
juice|jugo / zumo
coffee|café
tea|té
soda|gaseosa / refresco`),
};
export const verbs = `be|am / is / are|was / were|ser / estar
have|have / has|had|tener
do|do / does|did|hacer
go|go / goes|went|ir
come|come / comes|came|venir
eat|eat / eats|ate|comer
drink|drink / drinks|drank|beber
work|work / works|worked|trabajar
study|study / studies|studied|estudiar
learn|learn / learns|learned|aprender
speak|speak / speaks|spoke|hablar
say|say / says|said|decir
tell|tell / tells|told|decirle a alguien / contar
ask|ask / asks|asked|preguntar
answer|answer / answers|answered|responder
read|read / reads|read|leer
write|write / writes|wrote|escribir
listen|listen / listens|listened|escuchar
hear|hear / hears|heard|oír
see|see / sees|saw|ver
watch|watch / watches|watched|mirar
look|look / looks|looked|mirar
take|take / takes|took|tomar / llevar
bring|bring / brings|brought|traer
buy|buy / buys|bought|comprar
sell|sell / sells|sold|vender
pay|pay / pays|paid|pagar
want|want / wants|wanted|querer
need|need / needs|needed|necesitar
like|like / likes|liked|gustar
love|love / loves|loved|amar / encantar
know|know / knows|knew|saber / conocer
think|think / thinks|thought|pensar
understand|understand / understands|understood|entender
remember|remember / remembers|remembered|recordar
forget|forget / forgets|forgot|olvidar
live|live / lives|lived|vivir
open|open / opens|opened|abrir
close|close / closes|closed|cerrar
start|start / starts|started|empezar
finish|finish / finishes|finished|terminar
run|run / runs|ran|correr
walk|walk / walks|walked|caminar
play|play / plays|played|jugar / tocar un instrumento
sleep|sleep / sleeps|slept|dormir
wake up|wake up / wakes up|woke up|despertarse
cook|cook / cooks|cooked|cocinar
clean|clean / cleans|cleaned|limpiar
wash|wash / washes|washed|lavar
make|make / makes|made|hacer / fabricar
give|give / gives|gave|dar
find|find / finds|found|encontrar
lose|lose / loses|lost|perder
put|put / puts|put|poner
get|get / gets|got|obtener / conseguir
help|help / helps|helped|ayudar
call|call / calls|called|llamar
wait|wait / waits|waited|esperar
leave|leave / leaves|left|salir / dejar
meet|meet / meets|met|conocer / reunirse
send|send / sends|sent|enviar
receive|receive / receives|received|recibir
travel|travel / travels|traveled|viajar
drive|drive / drives|drove|conducir
swim|swim / swims|swam|nadar`.split('\n').map(line=>line.split('|') as [string,string,string,string]);
