import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    OneToMany
} from "typeorm";
import { User } from "../../user/entities/users.entity";
import { Comment } from './../../comment/entities/comment.entitis';


@Entity("posts")
export class Post {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string

    @Column()
    content!: string;

    @Column({ default: true })
    publised!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column()
    author_id!: number;

    @ManyToOne(() => User, (user) => user.posts, { onDelete: "CASCADE" })
    @JoinColumn({ name: "author_id" })
    author?: User;

    @OneToMany(() => Comment, (comment) => comment.post)    // ← add this
    comments?: Comment[];
}