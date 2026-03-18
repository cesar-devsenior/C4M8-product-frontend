import { Component, input, output } from "@angular/core";
import { User } from "../../models/user";

@Component({
    selector: 'app-user-card',
    templateUrl: './user-card.html'
})
export class UserCard {
    readonly info = input.required<User>();

    readonly detail = output<string>();
    readonly remove = output<string>();

    protected onDetails() {
        // Devolver el codigo del usuario que quiere ver detalle
        this.detail.emit(this.info().username);
    }

    protected onRemove() {
        if (confirm('Está seguro en eliminar este usuario?')) {
            // Devolver el codigo del usuario que quiere ver detalle
            this.remove.emit(this.info().username);
        }
    }

}