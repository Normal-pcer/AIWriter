"""数据库模型"""

from flask_sqlalchemy import SQLAlchemy
from typing import Optional

db = SQLAlchemy()


class Project(db.Model):
    """项目模型"""
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(128), nullable=False)
    content = db.Column(db.Text, nullable=False)

    def __init__(self, title: str, content: str = ""):
        self.title = title
        self.content = content

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "content": self.content
        }


class Chapter(db.Model):
    """章节模型"""
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(128), nullable=False)
    order_index = db.Column(db.Integer, nullable=False)
    content = db.Column(db.Text, nullable=False)

    project_id = db.Column(db.Integer, db.ForeignKey(
        'project.id'), nullable=False)
    parent_id = db.Column(db.Integer, db.ForeignKey(
        'chapter.id'), nullable=True)

    children = db.relationship('Chapter', backref=db.backref(
        'parent', remote_side=[id]), lazy='dynamic')

    def __init__(self, title: str, project_id: int, order_index: int, content: str = '', parent_id: Optional[int] = None):
        self.title = title
        self.project_id = project_id
        self.order_index = order_index
        self.content = content
        self.parent_id = parent_id

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'order_index': self.order_index,
            'content': self.content,
            'project_id': self.project_id,
            'parent_id': self.parent_id
        }
