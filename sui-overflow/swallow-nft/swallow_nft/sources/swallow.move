module swallow_nft::swallow;

use sui::object::{Self as object, UID, ID};
use sui::tx_context::{Self as tx_context, TxContext};
use sui::transfer;

use std::string::{Self as string, String};
use std::option::{Self as option, Option};



/// Character NFT
public struct Character has key, store {

    id: UID,

    name: String,

    base_blob: String,

    fused_blob: String,

    compatible_equipment: String,

    equipped_equipment: Option<ID>

}



/// Equipment NFT
public struct Equipment has key, store {

    id: UID,

    name: String,

    image_blob: String,

    equipped_by: Option<ID>

}




/// Mint Character NFT
public fun mint_character(

    name: String,

    base_blob: String,

    fused_blob: String,

    compatible_equipment: String,

    ctx: &mut TxContext

) {

    let character = Character {

        id: object::new(ctx),

        name,

        base_blob,

        fused_blob,

        compatible_equipment,

        equipped_equipment: option::none()

    };


    transfer::public_transfer(

        character,

        tx_context::sender(ctx)

    );

}





/// Mint Equipment NFT
public fun mint_equipment(

    name: String,

    image_blob: String,

    ctx: &mut TxContext

) {

    let equipment = Equipment {

        id: object::new(ctx),

        name,

        image_blob,

        equipped_by: option::none()

    };


    transfer::public_transfer(

        equipment,

        tx_context::sender(ctx)

    );

}





/// Equip Equipment NFT
public fun equip(

    character: &mut Character,

    equipment: &mut Equipment

) {


    // Character already using something

    assert!(

        option::is_none(

            &character.equipped_equipment

        ),

        0

    );


    // Equipment already in use

    assert!(

        option::is_none(

            &equipment.equipped_by

        ),

        1

    );



    // Equipment compatibility check

    assert!(

        string::as_bytes(

            &character.compatible_equipment

        )

        ==

        string::as_bytes(

            &equipment.name

        ),

        2

    );



    character.equipped_equipment =

        option::some(

            object::id(

                equipment

            )

        );



    equipment.equipped_by =

        option::some(

            object::id(

                character

            )

        );



}




/// Unequip Equipment NFT
public fun unequip(

    character: &mut Character,

    equipment: &mut Equipment

) {

    assert!(
        option::contains(
            &equipment.equipped_by,
            &object::id(character)
        ),
        3
    );


    character.equipped_equipment =
        option::none();


    equipment.equipped_by =
        option::none();

}


public struct Listing has key, store{

id:UID,

equipment_id:ID,

price:u64,

seller:address

}



public fun list(

equipment:&Equipment,

price:u64,

ctx:&mut TxContext

){

let listing = Listing{


id:object::new(ctx),

equipment_id:object::id(equipment),

price,

seller:tx_context::sender(ctx)

};


transfer::public_transfer(

listing,

tx_context::sender(ctx)

);


}


public fun cancel(

listing:Listing

){

let Listing{

id,

equipment_id:_,

price:_,

seller:_

}=listing;


object::delete(id);


}


public fun buy(

listing:Listing

){

let Listing{

id,

equipment_id:_,

price:_,

seller:_

}=listing;


object::delete(id);


}