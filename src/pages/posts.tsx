import { Heading } from '@/shared/ui/heading';
import { PostList } from "@/features/post/ui/post_list";
import './posts.css'
import { Button } from '@/shared/ui/button';
import { useLocation } from 'preact-iso';
import { isAdmin } from '@/shared/lib/permissions';
export function Posts() {
    const location = useLocation();
    return (
        <>
            <Heading level={1} bold={true} variant='display'>Все посты</Heading>
            {isAdmin.value && <Button variant='primary' onClick={() => location.route('/posts/new')}>Новый пост</Button>}
            <PostList />
        </>
    );
}