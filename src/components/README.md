1. Which component is the parent?

Ans: App is the parent of CategorySection, and CategorySection is the parent of Card

2.Which component is the child?

Ans: CategorySection is a child of App.
    Card is a child of CategorySection.

3. What data is passed as props?

Ans: From App → CategorySection:

    categoryName (e.g., “Technology”)

    books (array of book objects: title, author, imgSrc)
    
    From CategorySection → Card:
    
    title
    author
    imgSrc
    
    So all the book info flows downwards via props.

4. Where does children come from?

Ans:    the children of CategorySection are the Card components it renders. We didn’t pass children   explicitly; instead, CategorySection maps over the books array and composes Card components inside itself

